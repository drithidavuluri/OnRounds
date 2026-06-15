import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PublicNav } from "@/components/layout/public-nav";
import { PatientNav } from "@/components/layout/patient-nav";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MapPin, Phone, Globe } from "lucide-react";
import Link from "next/link";
import { getInitials } from "@/lib/utils";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("hospital_profiles")
    .select("name, tagline")
    .eq("slug", params.slug)
    .single();
  if (!data) return { title: "Hospital Not Found" };
  return { title: data.name, description: data.tagline ?? undefined };
}

export default async function PublicHospitalPage({ params }: Props) {
  const supabase = await createClient();

  const { data: hospital } = await supabase
    .from("hospital_profiles")
    .select("*")
    .eq("slug", params.slug)
    .single();

  if (!hospital) notFound();

  const [{ data: facilities }, { data: assocRows }] = await Promise.all([
    supabase.from("hospital_facilities").select("*").eq("hospital_id", hospital.id).order("sort_order"),
    supabase.from("doctor_hospital_associations")
      .select("id, doctor_id, designation, department")
      .eq("hospital_id", hospital.id)
      .eq("status", "approved")
      .limit(12),
  ]);

  // Resolve doctor profiles
  const doctorIds = (assocRows ?? []).map((a) => a.doctor_id);
  const { data: doctorProfiles } = doctorIds.length
    ? await supabase
        .from("doctor_profiles")
        .select("id, full_name, slug, avatar_url, headline")
        .in("id", doctorIds)
    : { data: [] };
  const docMap = new Map((doctorProfiles ?? []).map((d) => [d.id, d]));

  const { data: { user } } = await supabase.auth.getUser();
  let isPatient = false;
  if (user) {
    const { data: account } = await supabase.from("user_accounts").select("role").eq("id", user.id).single();
    isPatient = account?.role === "patient";
  }

  return (
    <>
      {isPatient ? <PatientNav /> : !user && <PublicNav />}
      <div className={`mx-auto max-w-2xl px-4 py-6 ${!user || isPatient ? "mt-2" : ""}`}>
        <div className="space-y-4">
          {/* Header */}
          <Card className="overflow-hidden">
            <div className="h-28 bg-gradient-to-br from-brand-plum/80 to-brand-violet" />
            <CardContent className="px-5 pb-5">
              <div className="-mt-10 mb-3">
                <Avatar className="h-20 w-20 border-4 border-white shadow-md rounded-2xl">
                  {hospital.logo_url && <AvatarImage src={hospital.logo_url} alt={hospital.name} />}
                  <AvatarFallback className="rounded-2xl text-lg">{getInitials(hospital.name)}</AvatarFallback>
                </Avatar>
              </div>
              <h1 className="text-xl font-bold text-text-primary">{hospital.name}</h1>
              {hospital.tagline && <p className="text-sm text-text-secondary mt-1">{hospital.tagline}</p>}
              <div className="flex flex-wrap gap-2 mt-3">
                {hospital.is_verified && <Badge variant="approved">Verified</Badge>}
                {hospital.bed_count && <Badge variant="secondary">{hospital.bed_count} Beds</Badge>}
                {hospital.established_year && <Badge variant="secondary">Est. {hospital.established_year}</Badge>}
              </div>
              <div className="mt-4 space-y-2">
                {hospital.address && (
                  <div className="flex items-start gap-2 text-xs text-text-secondary">
                    <MapPin className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                    {[hospital.address, hospital.area, hospital.city, hospital.pincode].filter(Boolean).join(", ")}
                  </div>
                )}
                {hospital.phone && (
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <Phone className="h-3.5 w-3.5 flex-shrink-0" />
                    {hospital.phone}
                  </div>
                )}
                {hospital.website && (
                  <div className="flex items-center gap-2 text-xs text-text-secondary">
                    <Globe className="h-3.5 w-3.5 flex-shrink-0" />
                    <a href={hospital.website} target="_blank" rel="noopener noreferrer" className="text-brand-plum hover:underline">
                      {hospital.website.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {hospital.about && (
            <Card>
              <CardHeader><CardTitle className="text-base">About</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-text-secondary whitespace-pre-wrap">{hospital.about}</p>
              </CardContent>
            </Card>
          )}

          {facilities && facilities.length > 0 && (
            <Card>
              <CardHeader><CardTitle className="text-base">Facilities</CardTitle></CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {facilities.map((f) => <Badge key={f.id} variant="secondary">{f.name}</Badge>)}
              </CardContent>
            </Card>
          )}

          {assocRows && assocRows.length > 0 && (
            <Card>
              <CardHeader><CardTitle className="text-base">Our Doctors</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {assocRows.map((assoc, idx) => {
                  const doc = docMap.get(assoc.doctor_id);
                  return (
                    <div key={assoc.id}>
                      {idx > 0 && <Separator className="mb-3" />}
                      <Link href={doc ? `/doctors/${doc.slug}` : "#"} className="flex items-center gap-3 group">
                        <Avatar className="h-10 w-10 flex-shrink-0">
                          {doc?.avatar_url && <AvatarImage src={doc.avatar_url} alt={doc.full_name} />}
                          <AvatarFallback className="text-xs">{getInitials(doc?.full_name ?? "D")}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="font-medium text-sm text-text-primary group-hover:text-brand-plum">{doc?.full_name}</p>
                          {assoc.designation && <p className="text-xs text-text-secondary">{assoc.designation}</p>}
                          {assoc.department && <p className="text-xs text-text-light">{assoc.department}</p>}
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}

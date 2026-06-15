import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { PublicNav } from "@/components/layout/public-nav";
import { PatientNav } from "@/components/layout/patient-nav";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getInitials } from "@/lib/utils";
import { MapPin } from "lucide-react";

export const metadata: Metadata = { title: "Hospitals" };

export default async function HospitalsPage({ searchParams }: { searchParams: { q?: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let isPatient = false;
  if (user) {
    const { data: account } = await supabase.from("user_accounts").select("role").eq("id", user.id).single();
    isPatient = account?.role === "patient";
  }

  let query = supabase
    .from("hospital_profiles")
    .select("id, name, slug, logo_url, tagline, area, city, bed_count, established_year, is_verified")
    .eq("is_profile_complete", true)
    .order("name")
    .limit(30);

  if (searchParams.q) {
    query = query.ilike("name", `%${searchParams.q}%`);
  }

  const { data: hospitals } = await query;

  return (
    <>
      {isPatient ? <PatientNav /> : !user && <PublicNav />}
      <div className={`mx-auto max-w-4xl px-4 py-6 ${!user || isPatient ? "mt-2" : ""}`}>
        <h1 className="text-2xl font-bold text-text-primary mb-6">Hospitals</h1>
        {hospitals?.length === 0 ? (
          <p className="text-text-secondary text-center py-16">No hospitals found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(hospitals ?? []).map((h) => (
              <Link key={h.id} href={`/hospitals/${h.slug}`} className="card p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
                <Avatar className="h-14 w-14 rounded-xl flex-shrink-0">
                  {h.logo_url && <AvatarImage src={h.logo_url} alt={h.name} />}
                  <AvatarFallback className="rounded-xl text-sm">{getInitials(h.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <p className="font-semibold text-sm text-text-primary">{h.name}</p>
                    {h.is_verified && <Badge variant="approved" className="text-xs px-1.5 py-0">✓</Badge>}
                  </div>
                  {h.tagline && <p className="text-xs text-text-secondary truncate mt-0.5">{h.tagline}</p>}
                  <p className="text-xs text-text-light flex items-center gap-1 mt-1">
                    <MapPin className="h-3 w-3" />{h.area}, {h.city}
                  </p>
                  {h.bed_count && <p className="text-xs text-text-light">{h.bed_count} Beds</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

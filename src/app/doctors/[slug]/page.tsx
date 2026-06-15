import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DoctorProfileView } from "@/components/profile/doctor-profile-view";
import { PublicNav } from "@/components/layout/public-nav";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("doctor_profiles")
    .select("full_name, headline")
    .eq("slug", params.slug)
    .single();
  if (!data) return { title: "Doctor Not Found" };
  return { title: data.full_name, description: data.headline ?? undefined };
}

export default async function PublicDoctorProfilePage({ params }: Props) {
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("doctor_profiles")
    .select("*")
    .eq("slug", params.slug)
    .single();

  if (!profile) notFound();

  const [
    { data: doctorSpecs },
    { data: education },
    { data: experience },
    { data: achievements },
    { data: assocRows },
  ] = await Promise.all([
    supabase.from("doctor_specializations").select("specialization_id, is_primary").eq("doctor_id", profile.id),
    supabase.from("doctor_education").select("*").eq("doctor_id", profile.id).order("sort_order"),
    supabase.from("doctor_experience").select("*").eq("doctor_id", profile.id).order("sort_order"),
    supabase.from("doctor_achievements").select("*").eq("doctor_id", profile.id).order("sort_order"),
    supabase.from("doctor_hospital_associations")
      .select("id, hospital_id, department, designation")
      .eq("doctor_id", profile.id)
      .eq("status", "approved"),
  ]);

  const specIds = (doctorSpecs ?? []).map((s) => s.specialization_id);
  const { data: specRows } = specIds.length
    ? await supabase.from("specializations").select("id, name").in("id", specIds)
    : { data: [] };
  const specMap = new Map((specRows ?? []).map((s) => [s.id, s.name]));
  const specializations = (doctorSpecs ?? []).map((s) => ({
    id: s.specialization_id,
    name: specMap.get(s.specialization_id) ?? "",
    is_primary: s.is_primary,
  }));

  const hospitalIds = (assocRows ?? []).map((a) => a.hospital_id).filter(Boolean) as string[];
  const { data: hospitals } = hospitalIds.length
    ? await supabase.from("hospital_profiles").select("id, name, slug, logo_url, area, city").in("id", hospitalIds)
    : { data: [] };
  const hospMap = new Map((hospitals ?? []).map((h) => [h.id, h]));
  const associations = (assocRows ?? []).map((a) => ({
    ...a,
    hospital_profiles: a.hospital_id ? (hospMap.get(a.hospital_id) ?? null) : null,
  }));

  const { data: { user } } = await supabase.auth.getUser();

  return (
    <>
      {!user && <PublicNav />}
      <div className={`mx-auto max-w-2xl px-4 py-6 ${!user ? "mt-2" : ""}`}>
        <DoctorProfileView
          profile={profile}
          specializations={specializations}
          education={education ?? []}
          experience={experience ?? []}
          achievements={achievements ?? []}
          associations={associations}
          isOwnProfile={false}
        />
      </div>
    </>
  );
}

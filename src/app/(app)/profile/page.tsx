import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { DoctorProfileView } from "@/components/profile/doctor-profile-view";

export const metadata: Metadata = { title: "My Profile" };

export default async function MyProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("doctor_profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) redirect("/onboarding/doctor");

  const [
    { data: doctorSpecs },
    { data: education },
    { data: experience },
    { data: achievements },
    { data: assocRows },
  ] = await Promise.all([
    supabase.from("doctor_specializations").select("specialization_id, is_primary").eq("doctor_id", user.id),
    supabase.from("doctor_education").select("*").eq("doctor_id", user.id).order("sort_order"),
    supabase.from("doctor_experience").select("*").eq("doctor_id", user.id).order("sort_order"),
    supabase.from("doctor_achievements").select("*").eq("doctor_id", user.id).order("sort_order"),
    supabase.from("doctor_hospital_associations")
      .select("id, hospital_id, department, designation")
      .eq("doctor_id", user.id)
      .eq("status", "approved"),
  ]);

  // Resolve specialization names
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

  // Resolve hospital profiles
  const hospitalIds = (assocRows ?? []).map((a) => a.hospital_id).filter(Boolean) as string[];
  const { data: hospitals } = hospitalIds.length
    ? await supabase.from("hospital_profiles").select("id, name, slug, logo_url, area, city").in("id", hospitalIds)
    : { data: [] };
  const hospMap = new Map((hospitals ?? []).map((h) => [h.id, h]));

  const associations = (assocRows ?? []).map((a) => ({
    ...a,
    hospital_profiles: a.hospital_id ? (hospMap.get(a.hospital_id) ?? null) : null,
  }));

  return (
    <DoctorProfileView
      profile={profile}
      specializations={specializations}
      education={education ?? []}
      experience={experience ?? []}
      achievements={achievements ?? []}
      associations={associations}
      isOwnProfile={true}
    />
  );
}

import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { HospitalAssociationsClient } from "./hospital-associations-client";

export const metadata: Metadata = { title: "Doctor Associations" };

export default async function HospitalAssociationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: adminRow } = await supabase
    .from("hospital_admins")
    .select("hospital_id")
    .eq("user_id", user.id)
    .single();

  if (!adminRow) redirect("/hospital/dashboard");

  const { data: assocRows } = await supabase
    .from("doctor_hospital_associations")
    .select("*")
    .eq("hospital_id", adminRow.hospital_id)
    .order("requested_at", { ascending: false });

  // Resolve doctor profiles
  const doctorIds = (assocRows ?? []).map((a) => a.doctor_id);
  const { data: doctors } = doctorIds.length
    ? await supabase.from("doctor_profiles").select("id, full_name, slug, avatar_url, headline").in("id", doctorIds)
    : { data: [] };
  const docMap = new Map((doctors ?? []).map((d) => [d.id, d]));

  const associations = (assocRows ?? []).map((a) => ({
    ...a,
    doctor: docMap.get(a.doctor_id) ?? null,
  }));

  return <HospitalAssociationsClient associations={associations} />;
}

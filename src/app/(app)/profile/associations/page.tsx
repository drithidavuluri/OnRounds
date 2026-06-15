import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { AssociationsClient } from "./associations-client";

export const metadata: Metadata = { title: "My Hospital Affiliations" };

export default async function AssociationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: assocRows } = await supabase
    .from("doctor_hospital_associations")
    .select("*")
    .eq("doctor_id", user.id)
    .order("created_at", { ascending: false });

  // Resolve hospital names for hospital_request type
  const hospitalIds = (assocRows ?? [])
    .map((a) => a.hospital_id)
    .filter(Boolean) as string[];

  const { data: hospitals } = hospitalIds.length
    ? await supabase.from("hospital_profiles").select("id, name, slug, logo_url, area, city").in("id", hospitalIds)
    : { data: [] };
  const hospMap = new Map((hospitals ?? []).map((h) => [h.id, h]));

  // Resolve OPD schedules for approved associations
  const approvedIds = (assocRows ?? []).filter((a) => a.status === "approved").map((a) => a.id);
  const { data: schedules } = approvedIds.length
    ? await supabase.from("opd_schedules").select("*").in("association_id", approvedIds)
    : { data: [] };
  const schedMap = new Map<string, typeof schedules>([]);
  for (const sched of schedules ?? []) {
    const list = schedMap.get(sched.association_id) ?? [];
    list.push(sched);
    schedMap.set(sched.association_id, list);
  }

  const associations = (assocRows ?? []).map((a) => ({
    ...a,
    hospital: a.hospital_id ? (hospMap.get(a.hospital_id) ?? null) : null,
    opd_schedules: schedMap.get(a.id) ?? [],
  }));

  return <AssociationsClient associations={associations} userId={user.id} />;
}

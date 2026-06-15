import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { HospitalProfileForm } from "./hospital-profile-form";

export const metadata: Metadata = { title: "Hospital Profile" };

export default async function HospitalProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: adminRow } = await supabase
    .from("hospital_admins")
    .select("hospital_id")
    .eq("user_id", user.id)
    .single();

  if (!adminRow) redirect("/onboarding/hospital");

  const { data: hospital } = await supabase
    .from("hospital_profiles")
    .select("*")
    .eq("id", adminRow.hospital_id)
    .single();

  if (!hospital) redirect("/onboarding/hospital");

  return (
    <div>
      <h1 className="text-xl font-bold text-text-primary mb-6">Hospital Profile</h1>
      <HospitalProfileForm hospital={hospital} />
    </div>
  );
}

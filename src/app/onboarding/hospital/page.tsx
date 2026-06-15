import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { HospitalOnboardingForm } from "./hospital-onboarding-form";

export default async function HospitalOnboardingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Check if admin already has a hospital
  const { data: adminRow } = await supabase
    .from("hospital_admins")
    .select("hospital_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminRow) {
    const { data: hospital } = await supabase
      .from("hospital_profiles")
      .select("is_profile_complete")
      .eq("id", adminRow.hospital_id)
      .single();
    if (hospital?.is_profile_complete) redirect("/hospital/dashboard");
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Set up your hospital profile</h1>
          <p className="text-text-secondary">Help doctors and patients discover your hospital</p>
        </div>
        <HospitalOnboardingForm userId={user.id} />
      </div>
    </div>
  );
}

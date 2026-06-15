import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DoctorOnboardingForm } from "./doctor-onboarding-form";

export default async function DoctorOnboardingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("doctor_profiles")
    .select("is_profile_complete")
    .eq("id", user.id)
    .single();

  if (profile?.is_profile_complete) redirect("/feed");

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Complete your profile</h1>
          <p className="text-text-secondary">Help colleagues find and connect with you</p>
        </div>
        <DoctorOnboardingForm userId={user.id} />
      </div>
    </div>
  );
}

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AppShell } from "@/components/layout/app-shell";
import type { UserRole } from "@/types";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: account } = await supabase
    .from("user_accounts")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!account) redirect("/login");

  // Patients don't have an app shell — redirect to public browse
  if (account.role === "patient") redirect("/doctors");

  // Get display name and avatar
  let displayName = user.email ?? "User";
  let avatarUrl: string | null = null;

  if (account.role === "doctor") {
    const { data: profile } = await supabase
      .from("doctor_profiles")
      .select("full_name, avatar_url")
      .eq("id", user.id)
      .single();
    if (profile) {
      displayName = profile.full_name;
      avatarUrl = profile.avatar_url;
    }
  } else {
    const { data: adminRow } = await supabase
      .from("hospital_admins")
      .select("hospital_id")
      .eq("user_id", user.id)
      .single();
    if (adminRow) {
      const { data: hp } = await supabase
        .from("hospital_profiles")
        .select("name, logo_url")
        .eq("id", adminRow.hospital_id)
        .single();
      if (hp) {
        displayName = hp.name;
        avatarUrl = hp.logo_url;
      }
    }
  }

  return (
    <AppShell
      role={account.role as UserRole}
      displayName={displayName}
      avatarUrl={avatarUrl}
    >
      {children}
    </AppShell>
  );
}

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function RootPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/landing");

  const { data: account } = await supabase
    .from("user_accounts")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!account) redirect("/login");

  if (account.role === "hospital_admin") redirect("/hospital/dashboard");
  if (account.role === "patient") redirect("/doctors");

  redirect("/feed");
}

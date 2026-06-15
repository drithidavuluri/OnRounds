import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { NewPostForm } from "./new-post-form";

export const metadata: Metadata = { title: "New Post" };

export default async function NewPostPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("doctor_profiles")
    .select("full_name, avatar_url")
    .eq("id", user.id)
    .single();

  if (!profile) redirect("/onboarding/doctor");

  return (
    <div>
      <h1 className="text-xl font-bold text-text-primary mb-6">Create Post</h1>
      <NewPostForm authorId={user.id} authorName={profile.full_name} authorAvatar={profile.avatar_url} />
    </div>
  );
}

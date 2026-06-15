import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { FeedClient } from "./feed-client";
import type { Post } from "@/types";

export const metadata: Metadata = { title: "Feed" };

export default async function FeedPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: rawPosts } = await supabase
    .from("posts")
    .select("*")
    .eq("is_published", true)
    .eq("visibility", "public")
    .order("created_at", { ascending: false })
    .limit(20);

  const authorIds = Array.from(new Set((rawPosts ?? []).map((p) => p.author_id)));
  const { data: authorProfiles } = authorIds.length
    ? await supabase
        .from("doctor_profiles")
        .select("id, full_name, slug, avatar_url, headline")
        .in("id", authorIds)
    : { data: [] };

  const { data: likes } = await supabase
    .from("post_likes")
    .select("post_id")
    .eq("doctor_id", user.id);

  const likedPostIds = new Set((likes ?? []).map((l) => l.post_id));
  const authorMap = new Map((authorProfiles ?? []).map((a) => [a.id, a]));

  const posts: Post[] = (rawPosts ?? []).map((p) => ({
    ...p,
    doctor_profiles: authorMap.get(p.author_id) ?? null,
    is_liked: likedPostIds.has(p.id),
  }));

  return <FeedClient posts={posts} currentUserId={user.id} />;
}

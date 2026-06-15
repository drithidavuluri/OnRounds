import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PostDetailClient } from "./post-detail-client";

interface Props { params: { id: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const supabase = await createClient();
  const { data } = await supabase.from("posts").select("content").eq("id", params.id).single();
  if (!data) return { title: "Post Not Found" };
  return { title: data.content.slice(0, 60) + "..." };
}

export default async function PostDetailPage({ params }: Props) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: post } = await supabase
    .from("posts")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!post) notFound();

  // Get author profile
  const { data: author } = await supabase
    .from("doctor_profiles")
    .select("id, full_name, slug, avatar_url, headline")
    .eq("id", post.author_id)
    .single();

  // Get comments
  const { data: commentRows } = await supabase
    .from("post_comments")
    .select("*")
    .eq("post_id", params.id)
    .order("created_at", { ascending: true });

  // Resolve comment authors
  const commentAuthorIds = Array.from(new Set((commentRows ?? []).map((c) => c.author_id)));
  const { data: commentAuthors } = commentAuthorIds.length
    ? await supabase.from("doctor_profiles").select("id, full_name, slug, avatar_url").in("id", commentAuthorIds)
    : { data: [] };
  const commentAuthorMap = new Map((commentAuthors ?? []).map((a) => [a.id, a]));

  const comments = (commentRows ?? []).map((c) => ({
    ...c,
    author: commentAuthorMap.get(c.author_id) ?? null,
  }));

  // Check if liked
  const isLiked = user
    ? !!(await supabase.from("post_likes").select("post_id").eq("post_id", params.id).eq("doctor_id", user.id).single()).data
    : false;

  return (
    <PostDetailClient
      post={{ ...post, doctor_profiles: author ?? null, is_liked: isLiked }}
      comments={comments}
      currentUserId={user?.id ?? null}
    />
  );
}

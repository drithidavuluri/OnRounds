"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { formatRelativeTime, getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Heart, MessageCircle, ArrowLeft, Share2 } from "lucide-react";
import type { Post } from "@/types";

type CommentWithAuthor = {
  id: string;
  post_id: string;
  author_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  author: { id: string; full_name: string; slug: string; avatar_url: string | null } | null;
};

const commentSchema = z.object({
  content: z.string().min(1, "Comment cannot be empty").max(1000),
});

interface Props {
  post: Post;
  comments: CommentWithAuthor[];
  currentUserId: string | null;
}

export function PostDetailClient({ post: initialPost, comments: initialComments, currentUserId }: Props) {
  const [post, setPost] = useState(initialPost);
  const [comments, setComments] = useState(initialComments);
  const router = useRouter();

  const { register, handleSubmit, reset, formState: { isSubmitting, errors } } = useForm<{ content: string }>({
    resolver: zodResolver(commentSchema),
  });

  async function toggleLike() {
    if (!currentUserId) { router.push("/login"); return; }
    const supabase = createClient();
    const isLiked = post.is_liked;
    setPost((prev) => ({ ...prev, is_liked: !isLiked, like_count: prev.like_count + (isLiked ? -1 : 1) }));

    if (isLiked) {
      await supabase.from("post_likes").delete().eq("post_id", post.id).eq("doctor_id", currentUserId);
    } else {
      await supabase.from("post_likes").insert({ post_id: post.id, doctor_id: currentUserId });
    }
  }

  async function submitComment(data: { content: string }) {
    if (!currentUserId) { router.push("/login"); return; }
    const supabase = createClient();

    const { data: comment, error } = await supabase
      .from("post_comments")
      .insert({ post_id: post.id, author_id: currentUserId, content: data.content })
      .select()
      .single();

    if (error || !comment) { toast.error("Failed to post comment"); return; }

    const { data: authorProfile } = await supabase
      .from("doctor_profiles")
      .select("id, full_name, slug, avatar_url")
      .eq("id", currentUserId)
      .single();

    setComments((prev) => [...prev, { ...comment, author: authorProfile ?? null }]);
    setPost((prev) => ({ ...prev, comment_count: prev.comment_count + 1 }));
    reset();
  }

  const author = post.doctor_profiles as { id: string; full_name: string; slug: string; avatar_url: string | null; headline: string | null } | null;

  return (
    <div className="space-y-4">
      <button onClick={() => router.back()} className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-brand-plum">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      {/* Post */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-start gap-3 mb-4">
            <Link href={author ? `/doctors/${author.slug}` : "#"}>
              <Avatar className="h-11 w-11">
                {author?.avatar_url && <AvatarImage src={author.avatar_url} alt={author.full_name} />}
                <AvatarFallback className="text-xs">{getInitials(author?.full_name ?? "D")}</AvatarFallback>
              </Avatar>
            </Link>
            <div>
              <Link href={author ? `/doctors/${author.slug}` : "#"} className="font-semibold text-sm text-text-primary hover:text-brand-plum">
                {author?.full_name ?? "Doctor"}
              </Link>
              {author?.headline && <p className="text-xs text-text-secondary">{author.headline}</p>}
              <p className="text-xs text-text-light mt-0.5">{formatRelativeTime(post.created_at)}</p>
            </div>
            {post.category && (
              <Badge variant="secondary" className="ml-auto text-xs">{post.category.replace(/_/g, " ")}</Badge>
            )}
          </div>

          <p className="text-sm text-text-primary whitespace-pre-wrap leading-relaxed mb-4">{post.content}</p>

          <div className="flex items-center gap-4 pt-3 border-t border-border/50">
            <button
              onClick={toggleLike}
              className={`flex items-center gap-1.5 text-sm transition-colors ${post.is_liked ? "text-red-500" : "text-text-secondary hover:text-red-500"}`}
            >
              <Heart className={`h-4 w-4 ${post.is_liked ? "fill-current" : ""}`} />
              <span>{post.like_count}</span>
            </button>
            <span className="flex items-center gap-1.5 text-sm text-text-secondary">
              <MessageCircle className="h-4 w-4" />
              <span>{post.comment_count}</span>
            </span>
            <button
              onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied"); }}
              className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-brand-plum ml-auto"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Comment box */}
      {currentUserId && (
        <Card>
          <CardContent className="p-4">
            <form onSubmit={handleSubmit(submitComment)} className="space-y-3">
              <Textarea
                placeholder="Write a comment..."
                rows={3}
                {...register("content")}
                error={errors.content?.message}
              />
              <div className="flex justify-end">
                <Button type="submit" size="sm" loading={isSubmitting}>Comment</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Comments */}
      {comments.length > 0 && (
        <div className="space-y-3">
          {comments.map((comment) => (
            <Card key={comment.id}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Link href={comment.author ? `/doctors/${comment.author.slug}` : "#"}>
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      {comment.author?.avatar_url && <AvatarImage src={comment.author.avatar_url} alt={comment.author.full_name} />}
                      <AvatarFallback className="text-xs">{getInitials(comment.author?.full_name ?? "D")}</AvatarFallback>
                    </Avatar>
                  </Link>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Link href={comment.author ? `/doctors/${comment.author.slug}` : "#"} className="font-medium text-xs text-text-primary hover:text-brand-plum">
                        {comment.author?.full_name ?? "Doctor"}
                      </Link>
                      <span className="text-xs text-text-light">{formatRelativeTime(comment.created_at)}</span>
                    </div>
                    <p className="text-sm text-text-primary mt-1">{comment.content}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

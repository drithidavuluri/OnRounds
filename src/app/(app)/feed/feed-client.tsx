"use client";

import { useState } from "react";
import Link from "next/link";
import { formatRelativeTime } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import { getInitials } from "@/lib/utils";
import { toast } from "sonner";
import type { Post } from "@/types";

interface FeedClientProps {
  posts: Post[];
  currentUserId: string;
}

export function FeedClient({ posts: initialPosts, currentUserId }: FeedClientProps) {
  const [posts, setPosts] = useState(initialPosts);

  async function toggleLike(postId: string, isLiked: boolean) {
    const supabase = createClient();
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, is_liked: !isLiked, like_count: p.like_count + (isLiked ? -1 : 1) }
          : p
      )
    );

    if (isLiked) {
      const { error } = await supabase
        .from("post_likes")
        .delete()
        .eq("post_id", postId)
        .eq("doctor_id", currentUserId);
      if (error) {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === postId ? { ...p, is_liked: isLiked, like_count: p.like_count + (isLiked ? 1 : -1) } : p
          )
        );
      }
    } else {
      const { error } = await supabase
        .from("post_likes")
        .insert({ post_id: postId, doctor_id: currentUserId });
      if (error) {
        setPosts((prev) =>
          prev.map((p) =>
            p.id === postId ? { ...p, is_liked: isLiked, like_count: p.like_count + (isLiked ? 1 : -1) } : p
          )
        );
      }
    }
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-text-secondary mb-2">No posts yet</p>
        <p className="text-sm text-text-light">Follow doctors to see their posts here</p>
        <Button className="mt-4" asChild>
          <Link href="/network">Explore Doctors</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onLike={toggleLike}
        />
      ))}
    </div>
  );
}

function PostCard({ post, onLike }: { post: Post; onLike: (id: string, liked: boolean) => void }) {
  const author = post.doctor_profiles as { id: string; full_name: string; slug: string; avatar_url: string | null; headline: string | null } | null;

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        {/* Author */}
        <div className="flex items-start gap-3 mb-4">
          <Link href={author ? `/doctors/${author.slug}` : "#"}>
            <Avatar className="h-10 w-10">
              {author?.avatar_url && <AvatarImage src={author.avatar_url} alt={author.full_name} />}
              <AvatarFallback className="text-xs">{getInitials(author?.full_name ?? "D")}</AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Link href={author ? `/doctors/${author.slug}` : "#"} className="font-semibold text-sm text-text-primary hover:text-brand-plum">
                {author?.full_name ?? "Doctor"}
              </Link>
              {post.category && (
                <Badge variant="secondary" className="text-xs">
                  {post.category.replace(/_/g, " ")}
                </Badge>
              )}
            </div>
            {author?.headline && (
              <p className="text-xs text-text-secondary truncate">{author.headline}</p>
            )}
            <p className="text-xs text-text-light mt-0.5">{formatRelativeTime(post.created_at)}</p>
          </div>
        </div>

        {/* Content */}
        <p className="text-sm text-text-primary whitespace-pre-wrap leading-relaxed mb-4">
          {post.content}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-4 pt-3 border-t border-border/50">
          <button
            onClick={() => onLike(post.id, post.is_liked ?? false)}
            className={`flex items-center gap-1.5 text-sm transition-colors ${
              post.is_liked ? "text-red-500" : "text-text-secondary hover:text-red-500"
            }`}
          >
            <Heart className={`h-4 w-4 ${post.is_liked ? "fill-current" : ""}`} />
            <span>{post.like_count}</span>
          </button>

          <Link
            href={`/posts/${post.id}`}
            className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-brand-plum transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{post.comment_count}</span>
          </Link>

          <button
            onClick={() => {
              navigator.clipboard?.writeText(`${window.location.origin}/posts/${post.id}`);
              toast.success("Link copied");
            }}
            className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-brand-plum transition-colors ml-auto"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

export function FeedSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <Card key={i}>
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-48" />
              </div>
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-3/5" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

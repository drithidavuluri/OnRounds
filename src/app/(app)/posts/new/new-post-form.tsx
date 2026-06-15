"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { POST_CATEGORIES } from "@/lib/constants";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { getInitials } from "@/lib/utils";
import type { PostCategory } from "@/types";

const schema = z.object({
  content: z.string().min(10, "Post must be at least 10 characters").max(3000, "Post must be under 3000 characters"),
  category: z.string(),
  visibility: z.enum(["public", "connections", "followers"] as const),
});

type FormData = z.infer<typeof schema>;

interface Props {
  authorId: string;
  authorName: string;
  authorAvatar: string | null;
}

export function NewPostForm({ authorId, authorName, authorAvatar }: Props) {
  const [loading, setLoading] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const router = useRouter();

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { category: "general", visibility: "public" },
  });

  watch("content", "");

  async function onSubmit(data: FormData) {
    setLoading(true);
    const supabase = createClient();

    const { error } = await supabase.from("posts").insert({
      author_id: authorId,
      content: data.content,
      category: data.category as PostCategory,
      visibility: data.visibility,
      is_published: true,
    });

    if (error) {
      toast.error("Failed to publish post");
      setLoading(false);
      return;
    }

    toast.success("Post published!");
    router.push("/feed");
    router.refresh();
  }

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex gap-3 mb-4">
          <Avatar className="h-10 w-10 flex-shrink-0">
            {authorAvatar && <AvatarFallback />}
            {authorAvatar && <img src={authorAvatar} className="h-full w-full object-cover rounded-full" alt={authorName} />}
            <AvatarFallback className="text-xs">{getInitials(authorName)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-medium text-sm text-text-primary">{authorName}</p>
            <div className="flex gap-2 mt-1">
              <Select defaultValue="public" onValueChange={(v) => setValue("visibility", v as "public" | "connections" | "followers")}>
                <SelectTrigger className="h-7 w-36 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="public">Public</SelectItem>
                  <SelectItem value="connections">Connections Only</SelectItem>
                  <SelectItem value="followers">Followers Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Textarea
              placeholder="Share a case discussion, clinical insight, research update, or professional experience..."
              rows={6}
              {...register("content", {
                onChange: (e) => setCharCount(e.target.value.length),
              })}
              error={errors.content?.message}
              className="resize-none"
            />
            <div className="flex justify-between items-center">
              <span className={`text-xs ${charCount > 2800 ? "text-error" : "text-text-light"}`}>
                {charCount} / 3000
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Category</Label>
            <Select defaultValue="general" onValueChange={(v) => setValue("category", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {POST_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat.toLowerCase().replace(/ /g, "_")}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={() => router.back()} className="flex-1">Cancel</Button>
            <Button type="submit" className="flex-1" loading={loading}>Publish Post</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

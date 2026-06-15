"use client";

import { useState } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

interface Props {
  targetId: string;
  currentUserId: string;
  initialFollowing: boolean;
}

export function FollowButton({ targetId, currentUserId, initialFollowing }: Props) {
  const [following, setFollowing] = useState(initialFollowing);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    const supabase = createClient();

    if (following) {
      const { error } = await supabase
        .from("doctor_follows")
        .delete()
        .eq("follower_id", currentUserId)
        .eq("following_id", targetId);
      if (error) { toast.error("Failed to unfollow"); }
      else { setFollowing(false); }
    } else {
      const { error } = await supabase
        .from("doctor_follows")
        .insert({ follower_id: currentUserId, following_id: targetId });
      if (error) { toast.error("Failed to follow"); }
      else {
        setFollowing(true);
        // Create notification for the followed user
        await supabase.from("notifications").insert({
          recipient_id: targetId,
          actor_id: currentUserId,
          type: "follow",
          message: "Someone started following you",
        });
      }
    }
    setLoading(false);
  }

  return (
    <Button
      size="sm"
      variant={following ? "outline" : "default"}
      onClick={toggle}
      loading={loading}
      className="flex-shrink-0"
    >
      {following ? "Unfollow" : "Follow"}
    </Button>
  );
}

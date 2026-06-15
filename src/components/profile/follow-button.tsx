"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

interface Props {
  targetId: string;
  currentUserId: string | null;
  initialFollowing: boolean;
  size?: "sm" | "default";
}

export function FollowButton({ targetId, currentUserId, initialFollowing, size = "sm" }: Props) {
  const [following, setFollowing] = useState(initialFollowing);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function toggle() {
    if (!currentUserId) {
      router.push("/patient-signup");
      return;
    }

    setLoading(true);
    const supabase = createClient();

    if (following) {
      const { error } = await supabase
        .from("doctor_follows")
        .delete()
        .eq("follower_id", currentUserId)
        .eq("following_id", targetId);
      if (error) toast.error("Failed to unfollow");
      else setFollowing(false);
    } else {
      const { error } = await supabase
        .from("doctor_follows")
        .insert({ follower_id: currentUserId, following_id: targetId });
      if (error) toast.error("Failed to follow");
      else setFollowing(true);
    }
    setLoading(false);
  }

  return (
    <Button
      size={size}
      variant={following ? "outline" : "default"}
      onClick={toggle}
      loading={loading}
      className="flex-shrink-0"
    >
      {following ? "Unfollow" : "Follow"}
    </Button>
  );
}

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import type { ConnectionStatus } from "@/types/database";

interface Props {
  targetId: string;
  currentUserId: string;
  initialStatus: ConnectionStatus | null;
}

export function ConnectButton({ targetId, currentUserId, initialStatus }: Props) {
  const [status, setStatus] = useState<ConnectionStatus | null>(initialStatus);
  const [loading, setLoading] = useState(false);

  async function sendRequest() {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.from("doctor_connections").insert({
      requester_id: currentUserId,
      addressee_id: targetId,
      status: "pending",
    });
    if (error) toast.error("Failed to send request");
    else {
      setStatus("pending");
      toast.success("Connection request sent");
    }
    setLoading(false);
  }

  async function withdraw() {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("doctor_connections")
      .delete()
      .eq("requester_id", currentUserId)
      .eq("addressee_id", targetId);
    if (error) toast.error("Failed to withdraw request");
    else setStatus(null);
    setLoading(false);
  }

  if (status === "accepted") {
    return (
      <Button size="sm" variant="outline" disabled className="flex-shrink-0">
        Connected
      </Button>
    );
  }

  if (status === "pending") {
    return (
      <Button size="sm" variant="outline" onClick={withdraw} loading={loading} className="flex-shrink-0">
        Pending
      </Button>
    );
  }

  return (
    <Button size="sm" variant="outline" onClick={sendRequest} loading={loading} className="flex-shrink-0">
      Connect
    </Button>
  );
}

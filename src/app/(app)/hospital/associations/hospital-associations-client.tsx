"use client";

import { useState } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { getInitials } from "@/lib/utils";
import Link from "next/link";
import { Users } from "lucide-react";
import type { AssociationRow } from "@/types";

type AssocWithDoctor = AssociationRow & {
  doctor: { id: string; full_name: string; slug: string; avatar_url: string | null; headline: string | null } | null;
};

interface Props {
  associations: AssocWithDoctor[];
}

export function HospitalAssociationsClient({ associations: initial }: Props) {
  const [associations, setAssociations] = useState(initial);
  const [rejectReason, setRejectReason] = useState<Record<string, string>>({});
  const pending = associations.filter((a) => a.status === "pending");
  const approved = associations.filter((a) => a.status === "approved");
  const rejected = associations.filter((a) => a.status === "rejected");

  async function approve(id: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("doctor_hospital_associations")
      .update({ status: "approved", approved_at: new Date().toISOString() })
      .eq("id", id);
    if (error) { toast.error("Failed to approve"); return; }
    setAssociations((prev) => prev.map((a) => a.id === id ? { ...a, status: "approved" as const } : a));
    toast.success("Association approved");
  }

  async function reject(id: string) {
    const reason = rejectReason[id] || "";
    const supabase = createClient();
    const { error } = await supabase
      .from("doctor_hospital_associations")
      .update({ status: "rejected", rejection_reason: reason || null })
      .eq("id", id);
    if (error) { toast.error("Failed to reject"); return; }
    setAssociations((prev) => prev.map((a) => a.id === id ? { ...a, status: "rejected" as const } : a));
    toast.success("Association rejected");
  }

  function AssocCard({ assoc, showActions }: { assoc: AssocWithDoctor; showActions?: boolean }) {
    const doc = assoc.doctor;
    return (
      <Card>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Link href={doc ? `/doctors/${doc.slug}` : "#"}>
              <Avatar className="h-10 w-10 flex-shrink-0">
                {doc?.avatar_url && <AvatarImage src={doc.avatar_url} alt={doc.full_name} />}
                <AvatarFallback className="text-xs">{getInitials(doc?.full_name ?? "D")}</AvatarFallback>
              </Avatar>
            </Link>
            <div className="flex-1 min-w-0">
              <Link href={doc ? `/doctors/${doc.slug}` : "#"} className="font-medium text-sm text-text-primary hover:text-brand-plum">
                {doc?.full_name ?? "Doctor"}
              </Link>
              {doc?.headline && <p className="text-xs text-text-secondary truncate">{doc.headline}</p>}
              <div className="flex gap-2 mt-1.5 flex-wrap">
                {assoc.designation && <span className="text-xs text-text-light">{assoc.designation}</span>}
                {assoc.department && <Badge variant="secondary" className="text-xs">{assoc.department}</Badge>}
              </div>
            </div>
            <Badge variant={assoc.status === "approved" ? "approved" : assoc.status === "pending" ? "pending" : "rejected"}>
              {assoc.status}
            </Badge>
          </div>

          {showActions && assoc.status === "pending" && (
            <div className="mt-3 pt-3 border-t border-border/50 space-y-2">
              <Input
                placeholder="Rejection reason (optional)"
                value={rejectReason[assoc.id] ?? ""}
                onChange={(e) => setRejectReason((prev) => ({ ...prev, [assoc.id]: e.target.value }))}
              />
              <div className="flex gap-2">
                <Button size="sm" className="flex-1" onClick={() => approve(assoc.id)}>Approve</Button>
                <Button size="sm" variant="outline" className="flex-1 text-error border-error hover:bg-error-background" onClick={() => reject(assoc.id)}>Reject</Button>
              </div>
            </div>
          )}

          {assoc.status === "rejected" && assoc.rejection_reason && (
            <p className="mt-2 text-xs text-error bg-error-background rounded-lg px-3 py-1.5">
              Reason: {assoc.rejection_reason}
            </p>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <div>
      <h1 className="text-xl font-bold text-text-primary mb-6">Doctor Associations</h1>

      <Tabs defaultValue="pending">
        <TabsList className="mb-4">
          <TabsTrigger value="pending">Pending ({pending.length})</TabsTrigger>
          <TabsTrigger value="approved">Approved ({approved.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejected.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          {pending.length === 0 ? (
            <div className="text-center py-12 text-text-secondary">
              <Users className="h-10 w-10 mx-auto mb-2 text-text-light" />
              No pending requests
            </div>
          ) : (
            <div className="space-y-3">
              {pending.map((a) => <AssocCard key={a.id} assoc={a} showActions />)}
            </div>
          )}
        </TabsContent>

        <TabsContent value="approved">
          {approved.length === 0 ? (
            <div className="text-center py-12 text-text-secondary">No approved associations</div>
          ) : (
            <div className="space-y-3">
              {approved.map((a) => <AssocCard key={a.id} assoc={a} />)}
            </div>
          )}
        </TabsContent>

        <TabsContent value="rejected">
          {rejected.length === 0 ? (
            <div className="text-center py-12 text-text-secondary">No rejected associations</div>
          ) : (
            <div className="space-y-3">
              {rejected.map((a) => <AssocCard key={a.id} assoc={a} />)}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

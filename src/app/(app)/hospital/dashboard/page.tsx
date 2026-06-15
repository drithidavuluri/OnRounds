import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, Building2, Bell } from "lucide-react";

export const metadata: Metadata = { title: "Hospital Dashboard" };

export default async function HospitalDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: adminRow } = await supabase
    .from("hospital_admins")
    .select("hospital_id")
    .eq("user_id", user.id)
    .single();

  if (!adminRow) redirect("/onboarding/hospital");

  const hospitalId = adminRow.hospital_id;

  const [{ data: hospital }, { data: pendingAssocs }, { data: approvedAssocs }] = await Promise.all([
    supabase.from("hospital_profiles").select("*").eq("id", hospitalId).single(),
    supabase.from("doctor_hospital_associations")
      .select("id")
      .eq("hospital_id", hospitalId)
      .eq("status", "pending"),
    supabase.from("doctor_hospital_associations")
      .select("id")
      .eq("hospital_id", hospitalId)
      .eq("status", "approved"),
  ]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-text-primary">{hospital?.name ?? "Hospital Dashboard"}</h1>
        <p className="text-text-secondary text-sm">{hospital?.area}, {hospital?.city}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-brand-violet/20 rounded-xl">
              <Users className="h-5 w-5 text-brand-plum" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{approvedAssocs?.length ?? 0}</p>
              <p className="text-xs text-text-secondary">Associated Doctors</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-warning-background rounded-xl">
              <Bell className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{pendingAssocs?.length ?? 0}</p>
              <p className="text-xs text-text-secondary">Pending Requests</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {(pendingAssocs?.length ?? 0) > 0 && (
        <Card className="mb-4 border-warning/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="h-4 w-4 text-warning" />
              Pending Association Requests
              <Badge variant="pending">{pendingAssocs!.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-text-secondary mb-3">
              {pendingAssocs!.length} doctor(s) have requested to associate with your hospital.
            </p>
            <Button size="sm" asChild>
              <Link href="/hospital/associations">Review Requests</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-3">
        <Link href="/hospital/profile" className="card p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
          <Building2 className="h-5 w-5 text-brand-plum" />
          <div>
            <p className="font-medium text-text-primary text-sm">Manage Hospital Profile</p>
            <p className="text-xs text-text-secondary">Update info, facilities, and departments</p>
          </div>
        </Link>
        <Link href="/hospital/associations" className="card p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
          <Users className="h-5 w-5 text-brand-plum" />
          <div>
            <p className="font-medium text-text-primary text-sm">Doctor Associations</p>
            <p className="text-xs text-text-secondary">Manage doctors affiliated with your hospital</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

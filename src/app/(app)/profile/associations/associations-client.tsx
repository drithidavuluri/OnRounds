"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Building2, Plus, Clock, Trash2 } from "lucide-react";
import type { AssociationRow, OpdScheduleRow } from "@/types";

type AssocWithHospital = AssociationRow & {
  hospital: { id: string; name: string; slug: string; logo_url: string | null; area: string | null; city: string | null } | null;
  opd_schedules: OpdScheduleRow[];
};

const selfAddedSchema = z.object({
  custom_hospital_name: z.string().min(2, "Hospital name is required"),
  designation: z.string().optional(),
  department: z.string().optional(),
});
type SelfAddedData = z.infer<typeof selfAddedSchema>;

const requestSchema = z.object({
  hospital_search: z.string().min(2, "Search for a hospital"),
  designation: z.string().optional(),
  department: z.string().optional(),
});
type RequestData = z.infer<typeof requestSchema>;

const opdSchema = z.object({
  day_of_week: z.enum(["monday","tuesday","wednesday","thursday","friday","saturday","sunday"] as const),
  start_time: z.string().min(1, "Start time required"),
  end_time: z.string().min(1, "End time required"),
  max_patients: z.string().optional(),
  fee: z.string().optional(),
  notes: z.string().optional(),
});
type OpdData = z.infer<typeof opdSchema>;

interface Props {
  associations: AssocWithHospital[];
  userId: string;
}

export function AssociationsClient({ associations: initial, userId }: Props) {
  const [associations, setAssociations] = useState(initial);
  const [selfAddedOpen, setSelfAddedOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const [opdOpen, setOpdOpen] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<{ id: string; name: string; city: string | null }[]>([]);
  const [selectedHospital, setSelectedHospital] = useState<{ id: string; name: string } | null>(null);
  const router = useRouter();

  const selfForm = useForm<SelfAddedData>({ resolver: zodResolver(selfAddedSchema) });
  const requestForm = useForm<RequestData>({ resolver: zodResolver(requestSchema) });
  const opdForm = useForm<OpdData>({ resolver: zodResolver(opdSchema) });

  async function searchHospitals(query: string) {
    if (query.length < 2) { setSearchResults([]); return; }
    const supabase = createClient();
    const { data } = await supabase
      .from("hospital_profiles")
      .select("id, name, city")
      .ilike("name", `%${query}%`)
      .limit(8);
    setSearchResults(data ?? []);
  }

  async function addSelfAdded(data: SelfAddedData) {
    const supabase = createClient();
    const { error } = await supabase.from("doctor_hospital_associations").insert({
      doctor_id: userId,
      association_type: "self_added",
      status: "approved",
      custom_hospital_name: data.custom_hospital_name,
      designation: data.designation || null,
      department: data.department || null,
      approved_at: new Date().toISOString(),
    });
    if (error) { toast.error("Failed to add hospital"); return; }
    toast.success("Hospital added to your profile");
    setSelfAddedOpen(false);
    selfForm.reset();
    router.refresh();
  }

  async function sendRequest(data: RequestData) {
    if (!selectedHospital) { toast.error("Select a hospital from the search results"); return; }
    const supabase = createClient();
    const { error } = await supabase.from("doctor_hospital_associations").insert({
      doctor_id: userId,
      hospital_id: selectedHospital.id,
      association_type: "hospital_request",
      status: "pending",
      designation: data.designation || null,
      department: data.department || null,
    });
    if (error) { toast.error("Failed to send request"); return; }
    toast.success(`Request sent to ${selectedHospital.name}`);
    setRequestOpen(false);
    requestForm.reset();
    setSelectedHospital(null);
    router.refresh();
  }

  async function addOpdSchedule(associationId: string, data: OpdData) {
    const supabase = createClient();
    const { error } = await supabase.from("opd_schedules").insert({
      association_id: associationId,
      day_of_week: data.day_of_week,
      start_time: data.start_time,
      end_time: data.end_time,
      max_patients: data.max_patients ? parseInt(data.max_patients, 10) : null,
      fee: data.fee ? parseFloat(data.fee) : null,
      notes: data.notes || null,
    });
    if (error) { toast.error("Failed to add OPD schedule"); return; }
    toast.success("OPD schedule added");
    setOpdOpen(null);
    opdForm.reset();
    router.refresh();
  }

  async function deleteAssociation(id: string) {
    const supabase = createClient();
    await supabase.from("doctor_hospital_associations").delete().eq("id", id);
    setAssociations((prev) => prev.filter((a) => a.id !== id));
    toast.success("Association removed");
  }

  const statusVariant = (status: string) => {
    if (status === "approved") return "approved" as const;
    if (status === "pending") return "pending" as const;
    return "rejected" as const;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-text-primary">Hospital Affiliations</h1>
        <div className="flex gap-2">
          <Dialog open={selfAddedOpen} onOpenChange={setSelfAddedOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm"><Plus className="h-4 w-4 mr-1.5" />Add Hospital</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Hospital (Self-Added)</DialogTitle>
              </DialogHeader>
              <form onSubmit={selfForm.handleSubmit(addSelfAdded)} className="space-y-4">
                <div className="space-y-1.5">
                  <Label>Hospital name *</Label>
                  <Input placeholder="e.g., Apollo Hospitals, Jubilee Hills" {...selfForm.register("custom_hospital_name")} error={selfForm.formState.errors.custom_hospital_name?.message} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Designation</Label>
                    <Input placeholder="Consultant" {...selfForm.register("designation")} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Department</Label>
                    <Input placeholder="Cardiology" {...selfForm.register("department")} />
                  </div>
                </div>
                <Button type="submit" className="w-full" loading={selfForm.formState.isSubmitting}>Add Hospital</Button>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={requestOpen} onOpenChange={setRequestOpen}>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Request Association</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Request Hospital Association</DialogTitle>
              </DialogHeader>
              <form onSubmit={requestForm.handleSubmit(sendRequest)} className="space-y-4">
                <div className="space-y-1.5">
                  <Label>Search hospital *</Label>
                  <Input
                    placeholder="Type hospital name..."
                    {...requestForm.register("hospital_search")}
                    onChange={(e) => { requestForm.setValue("hospital_search", e.target.value); searchHospitals(e.target.value); }}
                  />
                  {searchResults.length > 0 && (
                    <div className="border border-border rounded-xl overflow-hidden bg-white shadow-sm">
                      {searchResults.map((h) => (
                        <button
                          key={h.id}
                          type="button"
                          className="w-full text-left px-3 py-2 text-sm hover:bg-background-secondary"
                          onClick={() => { setSelectedHospital(h); requestForm.setValue("hospital_search", h.name); setSearchResults([]); }}
                        >
                          {h.name} {h.city && <span className="text-text-light">· {h.city}</span>}
                        </button>
                      ))}
                    </div>
                  )}
                  {selectedHospital && <p className="text-xs text-success">Selected: {selectedHospital.name}</p>}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Designation</Label>
                    <Input placeholder="Consultant" {...requestForm.register("designation")} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Department</Label>
                    <Input placeholder="Cardiology" {...requestForm.register("department")} />
                  </div>
                </div>
                <Button type="submit" className="w-full" loading={requestForm.formState.isSubmitting}>Send Request</Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {associations.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Building2 className="h-12 w-12 text-text-light mx-auto mb-3" />
            <p className="text-text-secondary mb-1">No hospital affiliations yet</p>
            <p className="text-sm text-text-light">Add hospitals where you practice</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {associations.map((assoc) => (
            <Card key={assoc.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="p-2 bg-background-secondary rounded-xl mt-0.5">
                      <Building2 className="h-4 w-4 text-brand-plum" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-text-primary">
                        {assoc.hospital?.name ?? assoc.custom_hospital_name ?? "Hospital"}
                      </p>
                      {assoc.designation && <p className="text-xs text-text-secondary">{assoc.designation}</p>}
                      {assoc.department && <p className="text-xs text-text-light">{assoc.department}</p>}
                      <div className="flex items-center gap-2 mt-1.5">
                        <Badge variant={statusVariant(assoc.status)}>{assoc.status}</Badge>
                        <Badge variant="secondary" className="text-xs">{assoc.association_type === "self_added" ? "Self-Added" : "Hospital Verified"}</Badge>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteAssociation(assoc.id)}
                    className="text-text-light hover:text-error transition-colors p-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {assoc.status === "approved" && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-medium text-text-secondary flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />OPD Schedule
                      </p>
                      <Dialog open={opdOpen === assoc.id} onOpenChange={(o) => setOpdOpen(o ? assoc.id : null)}>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-6 text-xs">+ Add Slot</Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Add OPD Schedule</DialogTitle>
                          </DialogHeader>
                          <form onSubmit={opdForm.handleSubmit((d) => addOpdSchedule(assoc.id, d))} className="space-y-4">
                            <div className="space-y-1.5">
                              <Label>Day *</Label>
                              <select
                                className="flex h-10 w-full items-center rounded-input border border-border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-plum"
                                {...opdForm.register("day_of_week")}
                              >
                                {["monday","tuesday","wednesday","thursday","friday","saturday","sunday"].map((d) => (
                                  <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>
                                ))}
                              </select>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-1.5">
                                <Label>Start time *</Label>
                                <Input type="time" {...opdForm.register("start_time")} error={opdForm.formState.errors.start_time?.message} />
                              </div>
                              <div className="space-y-1.5">
                                <Label>End time *</Label>
                                <Input type="time" {...opdForm.register("end_time")} error={opdForm.formState.errors.end_time?.message} />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-1.5">
                                <Label>Max patients</Label>
                                <Input type="number" placeholder="20" {...opdForm.register("max_patients")} />
                              </div>
                              <div className="space-y-1.5">
                                <Label>Consultation fee (₹)</Label>
                                <Input type="number" placeholder="500" {...opdForm.register("fee")} />
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <Label>Notes</Label>
                              <Input placeholder="Appointment only, etc." {...opdForm.register("notes")} />
                            </div>
                            <Button type="submit" className="w-full" loading={opdForm.formState.isSubmitting}>Add Schedule</Button>
                          </form>
                        </DialogContent>
                      </Dialog>
                    </div>
                    {assoc.opd_schedules.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {assoc.opd_schedules.map((s) => (
                          <span key={s.id} className="text-xs bg-background-secondary text-text-secondary px-2 py-1 rounded-full">
                            {s.day_of_week.slice(0,3).toUpperCase()} {s.start_time.slice(0,5)}–{s.end_time.slice(0,5)}
                            {s.fee && ` · ₹${s.fee}`}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-text-light">No OPD schedule added</p>
                    )}
                  </div>
                )}

                {assoc.status === "rejected" && assoc.rejection_reason && (
                  <p className="mt-2 text-xs text-error bg-error-background rounded-lg px-3 py-2">
                    Reason: {assoc.rejection_reason}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

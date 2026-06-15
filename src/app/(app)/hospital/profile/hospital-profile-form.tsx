"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { HYDERABAD_AREAS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Database } from "@/types/database";

type HospitalProfileRow = Database["public"]["Tables"]["hospital_profiles"]["Row"];

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  tagline: z.string().max(200).optional(),
  about: z.string().max(2000).optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  website: z.string().url().optional().or(z.literal("")),
  address: z.string().optional(),
  area: z.string().optional(),
  pincode: z.string().optional(),
  google_maps_url: z.string().optional(),
  established_year: z.string().optional(),
  bed_count: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function HospitalProfileForm({ hospital }: { hospital: HospitalProfileRow }) {
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: hospital.name,
      tagline: hospital.tagline ?? "",
      about: hospital.about ?? "",
      phone: hospital.phone ?? "",
      email: hospital.email ?? "",
      website: hospital.website ?? "",
      address: hospital.address ?? "",
      area: hospital.area ?? "",
      pincode: hospital.pincode ?? "",
      google_maps_url: hospital.google_maps_url ?? "",
      established_year: hospital.established_year?.toString() ?? "",
      bed_count: hospital.bed_count?.toString() ?? "",
    },
  });

  async function onSubmit(data: FormData) {
    setLoading(true);
    const supabase = createClient();

    const { error } = await supabase
      .from("hospital_profiles")
      .update({
        name: data.name,
        tagline: data.tagline || null,
        about: data.about || null,
        phone: data.phone || null,
        email: data.email || null,
        website: data.website || null,
        address: data.address || null,
        area: data.area || null,
        pincode: data.pincode || null,
        google_maps_url: data.google_maps_url || null,
        established_year: data.established_year ? parseInt(data.established_year) : null,
        bed_count: data.bed_count ? parseInt(data.bed_count) : null,
        is_profile_complete: true,
      })
      .eq("id", hospital.id);

    if (error) { toast.error("Failed to save profile"); }
    else { toast.success("Profile updated"); }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Card>
        <CardHeader><CardTitle className="text-base">Basic Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label>Hospital Name *</Label>
            <Input {...register("name")} error={errors.name?.message} />
          </div>
          <div className="space-y-1.5">
            <Label>Tagline</Label>
            <Input {...register("tagline")} placeholder="e.g. Excellence in healthcare since 1995" />
          </div>
          <div className="space-y-1.5">
            <Label>About</Label>
            <Textarea {...register("about")} rows={4} placeholder="Describe your hospital, specialties, and mission..." />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Contact & Location</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input {...register("phone")} placeholder="+91 ..." />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input {...register("email")} type="email" error={errors.email?.message} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Website</Label>
            <Input {...register("website")} placeholder="https://..." error={errors.website?.message} />
          </div>
          <div className="space-y-1.5">
            <Label>Address</Label>
            <Input {...register("address")} placeholder="Street address" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Area</Label>
              <Select defaultValue={hospital.area ?? ""} onValueChange={(v) => setValue("area", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select area" />
                </SelectTrigger>
                <SelectContent>
                  {HYDERABAD_AREAS.map((a) => (
                    <SelectItem key={a} value={a}>{a}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Pincode</Label>
              <Input {...register("pincode")} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Google Maps URL</Label>
            <Input {...register("google_maps_url")} placeholder="https://maps.google.com/..." />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Hospital Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Established Year</Label>
              <Input {...register("established_year")} type="number" placeholder="e.g. 1990" />
            </div>
            <div className="space-y-1.5">
              <Label>Bed Count</Label>
              <Input {...register("bed_count")} type="number" placeholder="e.g. 500" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Button type="submit" loading={loading} className="w-full">Save Profile</Button>
    </form>
  );
}

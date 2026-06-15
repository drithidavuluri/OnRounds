"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import { HYDERABAD_AREAS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const schema = z.object({
  name: z.string().min(3, "Hospital name is required"),
  tagline: z.string().max(160).optional(),
  about: z.string().max(2000).optional(),
  phone: z.string().min(1, "Phone number is required"),
  email: z.string().optional(),
  address: z.string().min(1, "Address is required"),
  area: z.string().min(1, "Area is required"),
  pincode: z.string().optional(),
  established_year: z.string().optional(),
  bed_count: z.string().optional(),
  website: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function HospitalOnboardingForm({ userId }: { userId: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setLoading(true);
    const supabase = createClient();
    const slug = slugify(data.name) + "-" + Math.random().toString(36).slice(2, 6);

    const { data: hospital, error } = await supabase
      .from("hospital_profiles")
      .insert({
        slug,
        name: data.name,
        tagline: data.tagline || null,
        about: data.about || null,
        phone: data.phone,
        email: data.email || null,
        address: data.address,
        city: "Hyderabad",
        area: data.area,
        pincode: data.pincode || null,
        website: data.website || null,
        established_year: data.established_year ? parseInt(data.established_year, 10) : null,
        bed_count: data.bed_count ? parseInt(data.bed_count, 10) : null,
        is_profile_complete: true,
      })
      .select("id")
      .single();

    if (error || !hospital) {
      toast.error("Failed to create hospital profile.");
      setLoading(false);
      return;
    }

    await supabase.from("hospital_admins").insert({
      user_id: userId,
      hospital_id: hospital.id,
      role: "primary",
    });

    toast.success("Hospital profile created! Welcome to OnRounds.");
    router.push("/hospital/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Hospital Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Hospital name *</Label>
            <Input id="name" placeholder="Apollo Hospitals, Jubilee Hills" {...register("name")} error={errors.name?.message} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="tagline">Tagline</Label>
            <Input id="tagline" placeholder="Touching Lives, Adding Years" {...register("tagline")} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="about">About the hospital</Label>
            <Textarea id="about" placeholder="Tell doctors and patients about your hospital..." rows={4} {...register("about")} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="established_year">Established year</Label>
              <Input id="established_year" type="number" placeholder="1990" {...register("established_year")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="bed_count">Number of beds</Label>
              <Input id="bed_count" type="number" placeholder="300" {...register("bed_count")} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Contact Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone *</Label>
              <Input id="phone" placeholder="+91 40 2222 3333" {...register("phone")} error={errors.phone?.message} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="info@hospital.com" {...register("email")} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="website">Website</Label>
            <Input id="website" type="url" placeholder="https://www.hospital.com" {...register("website")} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Location</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="address">Street address *</Label>
            <Input id="address" placeholder="Plot No. 1, Film Nagar, Jubilee Hills" {...register("address")} error={errors.address?.message} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Area *</Label>
              <Select onValueChange={(v) => setValue("area", v)}>
                <SelectTrigger error={errors.area?.message}>
                  <SelectValue placeholder="Select area" />
                </SelectTrigger>
                <SelectContent>
                  {HYDERABAD_AREAS.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pincode">Pincode</Label>
              <Input id="pincode" placeholder="500033" {...register("pincode")} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Button type="submit" className="w-full" size="lg" loading={loading}>
        Create Hospital Profile
      </Button>
    </form>
  );
}

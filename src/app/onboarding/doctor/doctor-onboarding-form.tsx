"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import { SPECIALIZATIONS, HYDERABAD_AREAS, CURRENT_ROLES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const schema = z.object({
  full_name: z.string().min(3, "Full name is required"),
  headline: z.string().max(160).optional(),
  bio: z.string().max(1000).optional(),
  phone: z.string().optional(),
  location_area: z.string().optional(),
  registration_number: z.string().optional(),
  registration_council: z.string().optional(),
  years_of_experience: z.string().optional(),
  doctor_role: z.string().optional(),
  primary_specialization: z.string().min(1, "Select at least one specialization"),
});

type FormData = z.infer<typeof schema>;

export function DoctorOnboardingForm({ userId }: { userId: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setLoading(true);
    const supabase = createClient();
    const slug = slugify(data.full_name) + "-" + Math.random().toString(36).slice(2, 6);

    const { error } = await supabase.from("doctor_profiles").upsert({
      id: userId,
      full_name: data.full_name,
      slug,
      headline: data.headline || null,
      bio: data.bio || null,
      phone: data.phone || null,
      location_city: "Hyderabad",
      location_area: data.location_area || null,
      registration_number: data.registration_number || null,
      registration_council: data.registration_council || null,
      years_of_experience: data.years_of_experience ? parseInt(data.years_of_experience, 10) : null,
      doctor_role: data.doctor_role || null,
      is_profile_complete: true,
      is_verified: !!(data.registration_number && data.registration_council),
    });

    if (error) {
      toast.error("Failed to save profile. Please try again.");
      setLoading(false);
      return;
    }

    const { data: spec } = await supabase
      .from("specializations")
      .select("id")
      .eq("name", data.primary_specialization)
      .single();

    if (spec) {
      await supabase.from("doctor_specializations").upsert({
        doctor_id: userId,
        specialization_id: spec.id,
        is_primary: true,
      });
    }

    toast.success("Profile created! Welcome to OnRounds.");
    router.push("/feed");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Basic Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="full_name">Full name *</Label>
            <Input id="full_name" placeholder="Dr. Arjun Sharma" {...register("full_name")} error={errors.full_name?.message} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="headline">Professional headline</Label>
            <Input id="headline" placeholder="Senior Cardiologist | Apollo Hospitals | 15+ Years" {...register("headline")} error={errors.headline?.message} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="bio">About you</Label>
            <Textarea id="bio" placeholder="Share your experience, interests, and what drives your practice..." rows={4} {...register("bio")} error={errors.bio?.message} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Primary specialization *</Label>
              <Select onValueChange={(v) => setValue("primary_specialization", v)}>
                <SelectTrigger error={errors.primary_specialization?.message}>
                  <SelectValue placeholder="Select specialization" />
                </SelectTrigger>
                <SelectContent>
                  {SPECIALIZATIONS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="years_of_experience">Years of experience</Label>
              <Input id="years_of_experience" type="number" min={0} max={60} placeholder="10" {...register("years_of_experience")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Current role</Label>
            <Select onValueChange={(v) => setValue("doctor_role", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select your current role" />
              </SelectTrigger>
              <SelectContent>
                {CURRENT_ROLES.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Registration Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="registration_number">Registration number <span className="text-text-light text-xs">(optional — adds verified ✓)</span></Label>
              <Input id="registration_number" placeholder="MCI-2010-XX-0000" {...register("registration_number")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="registration_council">Medical council <span className="text-text-light text-xs">(optional)</span></Label>
              <Input id="registration_council" placeholder="Telangana Medical Council" {...register("registration_council")} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Contact &amp; Location</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" type="tel" placeholder="+91 98765 43210" {...register("phone")} />
            </div>
            <div className="space-y-1.5">
              <Label>Area (Hyderabad)</Label>
              <Select onValueChange={(v) => setValue("location_area", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select area" />
                </SelectTrigger>
                <SelectContent>
                  {HYDERABAD_AREAS.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button type="submit" className="w-full" size="lg" loading={loading}>
        Complete Profile &amp; Enter OnRounds
      </Button>
    </form>
  );
}

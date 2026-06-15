"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail } from "lucide-react";
import type { UserRole } from "@/types/database";

const signupSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  role: z.enum(["doctor", "hospital_admin"] as const),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type SignupFormData = z.infer<typeof signupSchema>;

export function SignupForm() {
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<UserRole>("doctor");
  const [emailSent, setEmailSent] = useState("");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { role: "doctor" },
  });

  async function onSubmit(data: SignupFormData) {
    setLoading(true);
    const supabase = createClient();

    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: { role: data.role },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      toast.error(error.message || "Failed to create account");
      setLoading(false);
      return;
    }

    setEmailSent(data.email);
    setLoading(false);
  }

  if (emailSent) {
    return (
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="p-4 bg-brand-violet/20 rounded-full">
            <Mail className="h-10 w-10 text-brand-plum" />
          </div>
        </div>
        <h2 className="text-xl font-bold text-text-primary">Check your email</h2>
        <p className="text-text-secondary text-sm">
          We sent a confirmation link to <span className="font-medium text-text-primary">{emailSent}</span>.
          Click the link in the email to activate your account.
        </p>
        <p className="text-xs text-text-light">
          Didn&apos;t receive it? Check your spam folder.
        </p>
        <Link href="/login" className="block text-sm text-brand-plum font-medium hover:underline mt-2">
          Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-1.5">
        <Label>I am a</Label>
        <Select
          value={role}
          onValueChange={(v) => {
            const r = v as UserRole;
            setRole(r);
            setValue("role", r);
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select your role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="doctor">Doctor / Medical Professional</SelectItem>
            <SelectItem value="hospital_admin">Hospital Administrator</SelectItem>
          </SelectContent>
        </Select>
        {errors.role && <p className="text-xs text-error">{errors.role.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@hospital.com"
          autoComplete="email"
          {...register("email")}
          error={errors.email?.message}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="Min. 8 characters"
          autoComplete="new-password"
          {...register("password")}
          error={errors.password?.message}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="Repeat your password"
          autoComplete="new-password"
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />
      </div>

      <Button type="submit" className="w-full" loading={loading}>
        Create Account
      </Button>

      <p className="text-xs text-text-secondary text-center">
        By creating an account you agree to our{" "}
        <Link href="/terms" className="text-brand-plum hover:underline">Terms of Service</Link>{" "}
        and{" "}
        <Link href="/privacy" className="text-brand-plum hover:underline">Privacy Policy</Link>.
      </p>

      <p className="text-center text-sm text-text-secondary">
        Already have an account?{" "}
        <Link href="/login" className="text-brand-plum font-medium hover:underline">
          Sign In
        </Link>
      </p>
    </form>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type FormData = z.infer<typeof schema>;

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setLoading(true);
    const supabase = createClient();

    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    setSent(true);
  }

  if (sent) {
    return (
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-brand-violet/20 rounded-full flex items-center justify-center mx-auto">
          <span className="text-2xl">📧</span>
        </div>
        <h2 className="text-lg font-semibold text-text-primary">Check your email</h2>
        <p className="text-text-secondary text-sm">
          We sent a password reset link. Please check your inbox and spam folder.
        </p>
        <Link href="/login" className="text-brand-plum font-medium text-sm hover:underline">
          Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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

      <Button type="submit" className="w-full" loading={loading}>
        Send Reset Link
      </Button>

      <p className="text-center text-sm text-text-secondary">
        <Link href="/login" className="text-brand-plum font-medium hover:underline">
          Back to Sign In
        </Link>
      </p>
    </form>
  );
}

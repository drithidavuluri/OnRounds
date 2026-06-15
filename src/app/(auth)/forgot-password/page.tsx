import type { Metadata } from "next";
import { ForgotPasswordForm } from "./forgot-password-form";

export const metadata: Metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Reset your password</h1>
        <p className="text-text-secondary">We&apos;ll send you a link to reset your password</p>
      </div>
      <ForgotPasswordForm />
    </div>
  );
}

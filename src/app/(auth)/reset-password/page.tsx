import type { Metadata } from "next";
import { ResetPasswordForm } from "./reset-password-form";

export const metadata: Metadata = { title: "Set New Password" };

export default function ResetPasswordPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Set new password</h1>
        <p className="text-text-secondary">Choose a strong password for your account</p>
      </div>
      <ResetPasswordForm />
    </div>
  );
}

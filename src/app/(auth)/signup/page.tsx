import type { Metadata } from "next";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Create Account",
};

export default function SignupPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary mb-2">Create your account</h1>
        <p className="text-text-secondary">Join thousands of doctors on OnRounds</p>
      </div>
      <SignupForm />
    </div>
  );
}

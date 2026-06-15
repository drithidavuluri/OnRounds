import type { Metadata } from "next";
import { Suspense } from "react";
import { PublicNav } from "@/components/layout/public-nav";
import { PatientSignupForm } from "./patient-signup-form";

export const metadata: Metadata = { title: "Sign Up" };

export default function PatientSignupPage() {
  return (
    <>
      <PublicNav />
      <div className="mx-auto max-w-md px-4 py-12 mt-2">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Create your account</h1>
          <p className="text-text-secondary">Browse and follow doctors on OnRounds</p>
        </div>
        <Suspense fallback={null}>
          <PatientSignupForm />
        </Suspense>
      </div>
    </>
  );
}

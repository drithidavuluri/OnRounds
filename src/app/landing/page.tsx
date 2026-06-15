"use client";

import Link from "next/link";
import { useState } from "react";
import { AppLogo } from "@/components/layout/app-logo";
import { Button } from "@/components/ui/button";
import { Shield, Users, Stethoscope, Building2 } from "lucide-react";
import { APP_DESCRIPTION } from "@/lib/constants";

export default function LandingPage() {
  const [asked, setAsked] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <AppLogo />
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/signup">Join OnRounds</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-plum via-brand-plum/90 to-brand-violet-deep py-24 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
            Connect. Collaborate. <br />Advance Medicine.
          </h1>
          <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
            {APP_DESCRIPTION}
          </p>

          {!asked ? (
            <div className="flex flex-col items-center gap-4">
              <p className="text-white font-medium text-lg">Are you a doctor?</p>
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="bg-white text-brand-plum hover:bg-white/90 min-w-32"
                  asChild
                >
                  <Link href="/signup">Yes</Link>
                </Button>
                <Button
                  size="lg"
                  className="bg-white text-brand-plum hover:bg-white/90 min-w-32"
                  onClick={() => setAsked(true)}
                >
                  No
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <p className="text-white font-medium text-lg">What would you like to do?</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="bg-white text-brand-plum hover:bg-white/90"
                  asChild
                >
                  <Link href="/doctors">Browse Doctors</Link>
                </Button>
                <Button
                  size="lg"
                  className="bg-white/20 text-white border border-white/40 hover:bg-white/30"
                  asChild
                >
                  <Link href="/login">Sign In</Link>
                </Button>
              </div>
              <button
                onClick={() => setAsked(false)}
                className="text-white/60 text-sm hover:text-white mt-1"
              >
                ← Go back
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-text-primary text-center mb-10">
            Everything you need as a medical professional
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, title: "Professional Network", desc: "Connect with doctors across specialties and hospitals in Hyderabad" },
              { icon: Stethoscope, title: "Verified Profiles", desc: "Every doctor profile is verified with medical registration details" },
              { icon: Building2, title: "Hospital Affiliations", desc: "Showcase your hospital associations with OPD timings and departments" },
              { icon: Shield, title: "Patient Privacy", desc: "No patient data, no clinical records — pure professional networking" },
            ].map((feature) => (
              <div key={feature.title} className="card p-5">
                <div className="p-3 bg-brand-violet/20 rounded-xl w-fit mb-3">
                  <feature.icon className="h-5 w-5 text-brand-plum" />
                </div>
                <h3 className="font-semibold text-text-primary mb-1">{feature.title}</h3>
                <p className="text-sm text-text-secondary">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-brand-plum">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to join OnRounds?</h2>
          <p className="text-white/70 mb-6">Join medical professionals across Hyderabad</p>
          <Button size="lg" className="bg-white text-brand-plum hover:bg-white/90" asChild>
            <Link href="/signup">Create Account</Link>
          </Button>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-border/50 text-center">
        <p className="text-sm text-text-light">© {new Date().getFullYear()} OnRounds. All rights reserved.</p>
      </footer>
    </div>
  );
}

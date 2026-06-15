import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { PublicNav } from "@/components/layout/public-nav";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getInitials } from "@/lib/utils";
import { Shield, Users, Stethoscope, Building2, ArrowRight } from "lucide-react";
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from "@/lib/constants";

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/feed");

  // Featured doctors for the landing page
  const { data: featuredDoctors } = await supabase
    .from("doctor_profiles")
    .select("id, full_name, slug, avatar_url, headline, location_city")
    .eq("is_verified", true)
    .limit(6);

  // Featured hospitals
  const { data: featuredHospitals } = await supabase
    .from("hospital_profiles")
    .select("id, name, slug, logo_url, area, city, bed_count")
    .eq("is_verified", true)
    .limit(4);

  return (
    <div className="min-h-screen bg-background">
      <PublicNav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-plum via-brand-plum/90 to-brand-violet-deep py-20 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">
            The Professional Network for Doctors
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
            Connect. Collaborate. <br />Advance Medicine.
          </h1>
          <p className="text-brand-violet/80 text-lg mb-8 max-w-2xl mx-auto">
            {APP_DESCRIPTION}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" className="bg-white text-brand-plum hover:bg-white/90" asChild>
              <Link href="/signup">Join OnRounds Free</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/50 text-white hover:bg-white/10" asChild>
              <Link href="/doctors">Browse Doctors</Link>
            </Button>
          </div>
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

      {/* Featured Doctors */}
      {featuredDoctors && featuredDoctors.length > 0 && (
        <section className="py-12 px-4 bg-background-secondary">
          <div className="mx-auto max-w-5xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-primary">Featured Doctors</h2>
              <Link href="/doctors" className="text-sm text-brand-plum font-medium hover:underline flex items-center gap-1">
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {featuredDoctors.map((doc) => (
                <Link key={doc.id} href={`/doctors/${doc.slug}`} className="card p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-2">
                    <Avatar className="h-10 w-10">
                      {doc.avatar_url && <AvatarImage src={doc.avatar_url} alt={doc.full_name} />}
                      <AvatarFallback className="text-xs">{getInitials(doc.full_name)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-text-primary truncate">{doc.full_name}</p>
                      <p className="text-xs text-text-secondary truncate">{doc.location_city}</p>
                    </div>
                  </div>
                  {doc.headline && <p className="text-xs text-text-secondary line-clamp-2">{doc.headline}</p>}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Hospitals */}
      {featuredHospitals && featuredHospitals.length > 0 && (
        <section className="py-12 px-4">
          <div className="mx-auto max-w-5xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text-primary">Hospitals on OnRounds</h2>
              <Link href="/hospitals" className="text-sm text-brand-plum font-medium hover:underline flex items-center gap-1">
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {featuredHospitals.map((h) => (
                <Link key={h.id} href={`/hospitals/${h.slug}`} className="card p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
                  <Avatar className="h-12 w-12 rounded-xl flex-shrink-0">
                    {h.logo_url && <AvatarImage src={h.logo_url} alt={h.name} />}
                    <AvatarFallback className="rounded-xl text-sm">{getInitials(h.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm text-text-primary">{h.name}</p>
                    <p className="text-xs text-text-secondary">{h.area}, {h.city}</p>
                    {h.bed_count && <p className="text-xs text-text-light">{h.bed_count} Beds</p>}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 px-4 bg-brand-plum">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to join OnRounds?</h2>
          <p className="text-brand-violet/80 mb-6">Join thousands of medical professionals across Hyderabad</p>
          <Button size="lg" className="bg-white text-brand-plum hover:bg-white/90" asChild>
            <Link href="/signup">Create Free Account</Link>
          </Button>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-border/50 text-center">
        <p className="text-sm text-text-light">© {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
        <p className="text-xs text-text-light mt-1">{APP_TAGLINE}</p>
      </footer>
    </div>
  );
}

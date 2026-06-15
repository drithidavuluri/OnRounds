import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { PublicNav } from "@/components/layout/public-nav";
import { DoctorSearchClient } from "./doctor-search-client";

export const metadata: Metadata = { title: "Find Doctors" };

export default async function DoctorsPage({ searchParams }: { searchParams: { q?: string; spec?: string; area?: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let query = supabase
    .from("doctor_profiles")
    .select("id, full_name, slug, avatar_url, headline, location_area, location_city, years_of_experience, is_verified")
    .eq("is_profile_complete", true)
    .order("follower_count", { ascending: false })
    .limit(30);

  if (searchParams.q) {
    query = query.ilike("full_name", `%${searchParams.q}%`);
  }
  if (searchParams.area) {
    query = query.eq("location_area", searchParams.area);
  }

  const { data: doctors } = await query;
  const { data: specializations } = await supabase.from("specializations").select("id, name").order("name");

  return (
    <>
      {!user && <PublicNav />}
      <div className={`mx-auto max-w-4xl px-4 py-6 ${!user ? "mt-2" : ""}`}>
        <DoctorSearchClient
          doctors={doctors ?? []}
          specializations={specializations ?? []}
          initialQuery={searchParams}
        />
      </div>
    </>
  );
}

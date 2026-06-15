"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { FollowButton } from "@/components/profile/follow-button";
import { getInitials } from "@/lib/utils";
import { Search, MapPin } from "lucide-react";
import { HYDERABAD_AREAS } from "@/lib/constants";

type Doctor = {
  id: string;
  full_name: string;
  slug: string;
  avatar_url: string | null;
  headline: string | null;
  location_area: string | null;
  location_city: string | null;
  years_of_experience: number | null;
  is_verified: boolean;
};

interface Props {
  doctors: Doctor[];
  specializations: { id: string; name: string }[];
  initialQuery: { q?: string; spec?: string; area?: string };
  currentUserId?: string | null;
  followingIds?: string[];
}

export function DoctorSearchClient({ doctors, initialQuery, currentUserId, followingIds = [] }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery.q ?? "");
  const [area, setArea] = useState(initialQuery.area ?? "");
  const [isPending, startTransition] = useTransition();

  function applyFilters(newQuery: string, newArea: string) {
    const params = new URLSearchParams();
    if (newQuery) params.set("q", newQuery);
    if (newArea) params.set("area", newArea);
    startTransition(() => {
      router.push(`/doctors?${params.toString()}`);
    });
  }

  const showFollow = currentUserId !== undefined;

  return (
    <div>
      <h1 className="text-2xl font-bold text-text-primary mb-6">Find Doctors</h1>

      {/* Search filters */}
      <div className="flex gap-3 mb-6 flex-col sm:flex-row">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-light" />
          <Input
            className="pl-9"
            placeholder="Search by name..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              applyFilters(e.target.value, area);
            }}
          />
        </div>
        <Select value={area} onValueChange={(v) => { setArea(v === "all" ? "" : v); applyFilters(query, v === "all" ? "" : v); }}>
          <SelectTrigger className="sm:w-48">
            <SelectValue placeholder="All Areas" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Areas</SelectItem>
            {HYDERABAD_AREAS.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {isPending ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[1,2,3,4].map((i) => (
            <div key={i} className="card p-4 flex gap-3">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-48" />
              </div>
            </div>
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-text-secondary">No doctors found</p>
          <p className="text-sm text-text-light mt-1">Try adjusting your search</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {doctors.map((doc) => (
            <div key={doc.id} className="card p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <Link href={`/doctors/${doc.slug}`} className="flex items-start gap-3 flex-1 min-w-0">
                  <Avatar className="h-12 w-12 flex-shrink-0">
                    {doc.avatar_url && <AvatarImage src={doc.avatar_url} alt={doc.full_name} />}
                    <AvatarFallback className="text-sm">{getInitials(doc.full_name)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="font-semibold text-sm text-text-primary">{doc.full_name}</p>
                      {doc.is_verified && <Badge variant="approved" className="text-xs px-1.5 py-0">✓</Badge>}
                    </div>
                    {doc.headline && <p className="text-xs text-text-secondary line-clamp-2 mt-0.5">{doc.headline}</p>}
                    {doc.location_area && (
                      <p className="text-xs text-text-light mt-1 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />{doc.location_area}, {doc.location_city}
                      </p>
                    )}
                    {doc.years_of_experience && (
                      <p className="text-xs text-text-light">{doc.years_of_experience}+ Years Experience</p>
                    )}
                  </div>
                </Link>
                {showFollow && (
                  <FollowButton
                    targetId={doc.id}
                    currentUserId={currentUserId ?? null}
                    initialFollowing={followingIds.includes(doc.id)}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

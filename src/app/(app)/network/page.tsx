import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getInitials } from "@/lib/utils";
import { FollowButton } from "./follow-button";
import { Users } from "lucide-react";

export const metadata: Metadata = { title: "Network" };

export default async function NetworkPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Who I follow
  const { data: followingRows } = await supabase
    .from("doctor_follows")
    .select("following_id")
    .eq("follower_id", user.id);
  const followingIds = (followingRows ?? []).map((r) => r.following_id);

  // Who follows me
  const { data: followerRows } = await supabase
    .from("doctor_follows")
    .select("follower_id")
    .eq("following_id", user.id);
  const followerIds = (followerRows ?? []).map((r) => r.follower_id);

  // Suggestions: doctors I'm not already following (excluding self)
  const { data: suggestions } = await supabase
    .from("doctor_profiles")
    .select("id, full_name, slug, avatar_url, headline, is_verified")
    .neq("id", user.id)
    .not("id", "in", followingIds.length ? `(${followingIds.join(",")})` : `('${user.id}')`)
    .eq("is_profile_complete", true)
    .limit(12);

  // Following profiles
  const { data: followingProfiles } = followingIds.length
    ? await supabase
        .from("doctor_profiles")
        .select("id, full_name, slug, avatar_url, headline, is_verified")
        .in("id", followingIds)
    : { data: [] };

  // Follower profiles
  const { data: followerProfiles } = followerIds.length
    ? await supabase
        .from("doctor_profiles")
        .select("id, full_name, slug, avatar_url, headline, is_verified")
        .in("id", followerIds)
    : { data: [] };

  const followingSet = new Set(followingIds);

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-text-primary">Network</h1>

      {/* Suggestions */}
      <section>
        <h2 className="text-base font-semibold text-text-primary mb-3">People to Follow</h2>
        {(!suggestions || suggestions.length === 0) ? (
          <p className="text-text-secondary text-sm">No suggestions right now.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {suggestions.map((doc) => (
              <Card key={doc.id}>
                <CardContent className="p-4 flex items-center gap-3">
                  <Link href={`/doctors/${doc.slug}`}>
                    <Avatar className="h-11 w-11 flex-shrink-0">
                      {doc.avatar_url && <AvatarFallback />}
                      {doc.avatar_url && <img src={doc.avatar_url} alt={doc.full_name} className="h-full w-full object-cover rounded-full" />}
                      <AvatarFallback className="text-xs">{getInitials(doc.full_name)}</AvatarFallback>
                    </Avatar>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <Link href={`/doctors/${doc.slug}`} className="font-medium text-sm text-text-primary hover:text-brand-plum truncate">{doc.full_name}</Link>
                      {doc.is_verified && <Badge variant="approved" className="text-xs px-1 py-0">✓</Badge>}
                    </div>
                    {doc.headline && <p className="text-xs text-text-secondary truncate">{doc.headline}</p>}
                  </div>
                  <FollowButton targetId={doc.id} initialFollowing={false} currentUserId={user.id} />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Following */}
      <section>
        <h2 className="text-base font-semibold text-text-primary mb-3">Following ({followingProfiles?.length ?? 0})</h2>
        {(!followingProfiles || followingProfiles.length === 0) ? (
          <p className="text-text-secondary text-sm">You&apos;re not following anyone yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {followingProfiles.map((doc) => (
              <Card key={doc.id}>
                <CardContent className="p-4 flex items-center gap-3">
                  <Link href={`/doctors/${doc.slug}`}>
                    <Avatar className="h-11 w-11 flex-shrink-0">
                      {doc.avatar_url && <img src={doc.avatar_url} alt={doc.full_name} className="h-full w-full object-cover rounded-full" />}
                      <AvatarFallback className="text-xs">{getInitials(doc.full_name)}</AvatarFallback>
                    </Avatar>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/doctors/${doc.slug}`} className="font-medium text-sm text-text-primary hover:text-brand-plum truncate block">{doc.full_name}</Link>
                    {doc.headline && <p className="text-xs text-text-secondary truncate">{doc.headline}</p>}
                  </div>
                  <FollowButton targetId={doc.id} initialFollowing={true} currentUserId={user.id} />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Followers */}
      <section>
        <h2 className="text-base font-semibold text-text-primary mb-3">Followers ({followerProfiles?.length ?? 0})</h2>
        {(!followerProfiles || followerProfiles.length === 0) ? (
          <div className="text-center py-8">
            <Users className="h-10 w-10 text-text-light mx-auto mb-2" />
            <p className="text-text-secondary text-sm">No followers yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {followerProfiles.map((doc) => (
              <Card key={doc.id}>
                <CardContent className="p-4 flex items-center gap-3">
                  <Link href={`/doctors/${doc.slug}`}>
                    <Avatar className="h-11 w-11 flex-shrink-0">
                      {doc.avatar_url && <img src={doc.avatar_url} alt={doc.full_name} className="h-full w-full object-cover rounded-full" />}
                      <AvatarFallback className="text-xs">{getInitials(doc.full_name)}</AvatarFallback>
                    </Avatar>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link href={`/doctors/${doc.slug}`} className="font-medium text-sm text-text-primary hover:text-brand-plum truncate block">{doc.full_name}</Link>
                    {doc.headline && <p className="text-xs text-text-secondary truncate">{doc.headline}</p>}
                  </div>
                  <FollowButton targetId={doc.id} initialFollowing={followingSet.has(doc.id)} currentUserId={user.id} />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

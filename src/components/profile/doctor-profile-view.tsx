import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getInitials } from "@/lib/utils";
import {
  MapPin, GraduationCap, Briefcase, Award, Building2,
  Edit, Star
} from "lucide-react";
import type { DoctorProfileRow, DoctorEducationRow, DoctorExperienceRow, DoctorAchievementRow } from "@/types";

interface Props {
  profile: DoctorProfileRow;
  specializations: Array<{ id: string; name: string; is_primary: boolean }>;
  education: DoctorEducationRow[];
  experience: DoctorExperienceRow[];
  achievements: DoctorAchievementRow[];
  associations: Array<{
    id: string;
    department: string | null;
    designation: string | null;
    hospital_profiles: { id: string; name: string; slug: string; logo_url: string | null; area: string | null; city: string | null } | null;
    opd_schedules?: Array<{ day_of_week: string; start_time: string; end_time: string; fee: number | null }>;
  }>;
  isOwnProfile?: boolean;
  followButton?: React.ReactNode;
}

export function DoctorProfileView({
  profile, specializations, education, experience, achievements, associations, isOwnProfile, followButton
}: Props) {
  const primarySpec = specializations.find((s) => s.is_primary);

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <Card className="overflow-hidden">
        {/* Cover */}
        <div className="h-28 bg-gradient-to-br from-brand-plum to-brand-violet-deep" />
        <CardContent className="px-5 pb-5">
          <div className="flex items-end justify-between -mt-12 mb-3">
            <Avatar className="h-20 w-20 border-4 border-white shadow-md">
              {profile.avatar_url && <AvatarImage src={profile.avatar_url} alt={profile.full_name} />}
              <AvatarFallback className="text-lg">{getInitials(profile.full_name)}</AvatarFallback>
            </Avatar>
            {isOwnProfile ? (
              <Button variant="outline" size="sm" asChild>
                <Link href="/profile/edit"><Edit className="h-3.5 w-3.5 mr-1.5" />Edit Profile</Link>
              </Button>
            ) : followButton}
          </div>

          <h1 className="text-xl font-bold text-text-primary">{profile.full_name}</h1>
          {profile.headline && <p className="text-sm text-text-secondary mt-1">{profile.headline}</p>}

          <div className="flex flex-wrap gap-2 mt-3">
            {primarySpec && (
              <Badge variant="default">{primarySpec.name}</Badge>
            )}
            {profile.years_of_experience && (
              <Badge variant="secondary">{profile.years_of_experience}+ Years</Badge>
            )}
            {profile.is_verified && (
              <Badge variant="approved">Verified</Badge>
            )}
          </div>

          <div className="mt-3 space-y-1.5">
            {(profile.location_city || profile.location_area) && (
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                {[profile.location_area, profile.location_city].filter(Boolean).join(", ")}
              </div>
            )}
            {profile.registration_number && (
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <Star className="h-3.5 w-3.5 flex-shrink-0" />
                Reg: {profile.registration_number} · {profile.registration_council}
              </div>
            )}
          </div>

          <div className="flex gap-6 mt-4 pt-3 border-t border-border/50">
            <div className="text-center">
              <p className="font-bold text-text-primary">{profile.follower_count}</p>
              <p className="text-xs text-text-secondary">Followers</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-text-primary">{profile.connection_count}</p>
              <p className="text-xs text-text-secondary">Connections</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-text-primary">{profile.post_count}</p>
              <p className="text-xs text-text-secondary">Posts</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      {profile.bio && (
        <Card>
          <CardHeader><CardTitle className="text-base">About</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-text-secondary whitespace-pre-wrap">{profile.bio}</p>
          </CardContent>
        </Card>
      )}

      {/* Hospital Associations */}
      {associations.length > 0 && (
        <Card>
          <CardHeader className="pb-3 flex-row items-center justify-between">
            <CardTitle className="text-base">Hospital Affiliations</CardTitle>
            {isOwnProfile && (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/profile/associations">Manage</Link>
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {associations.map((assoc, idx) => (
              <div key={assoc.id}>
                {idx > 0 && <Separator className="mb-4" />}
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-background-secondary rounded-xl">
                    <Building2 className="h-4 w-4 text-brand-plum" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/hospitals/${assoc.hospital_profiles?.slug ?? ""}`}
                      className="font-medium text-sm text-text-primary hover:text-brand-plum"
                    >
                      {assoc.hospital_profiles?.name ?? "Hospital"}
                    </Link>
                    {assoc.designation && (
                      <p className="text-xs text-text-secondary">{assoc.designation}</p>
                    )}
                    {assoc.department && (
                      <p className="text-xs text-text-light">{assoc.department}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Specializations */}
      {specializations.length > 0 && (
        <Card>
          <CardHeader><CardTitle className="text-base">Specializations</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {specializations.map((s) => (
              <Badge key={s.id} variant={s.is_primary ? "default" : "secondary"}>{s.name}</Badge>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <Card>
          <CardHeader className="pb-3 flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Briefcase className="h-4 w-4" /> Experience
            </CardTitle>
            {isOwnProfile && (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/profile/edit/experience">Edit</Link>
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {experience.map((exp, idx) => (
              <div key={exp.id}>
                {idx > 0 && <Separator className="mb-4" />}
                <p className="font-medium text-sm text-text-primary">{exp.role}</p>
                <p className="text-sm text-text-secondary">{exp.institution}</p>
                {exp.location && <p className="text-xs text-text-light">{exp.location}</p>}
                <p className="text-xs text-text-light mt-0.5">
                  {exp.year_start} – {exp.is_current ? "Present" : exp.year_end}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Education */}
      {education.length > 0 && (
        <Card>
          <CardHeader className="pb-3 flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <GraduationCap className="h-4 w-4" /> Education
            </CardTitle>
            {isOwnProfile && (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/profile/edit/education">Edit</Link>
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {education.map((edu, idx) => (
              <div key={edu.id}>
                {idx > 0 && <Separator className="mb-4" />}
                <p className="font-medium text-sm text-text-primary">{edu.degree}</p>
                <p className="text-sm text-text-secondary">{edu.institution}</p>
                <p className="text-xs text-text-light mt-0.5">
                  {edu.year_start} – {edu.year_end ?? "Present"}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <Card>
          <CardHeader className="pb-3 flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <Award className="h-4 w-4" /> Awards &amp; Achievements
            </CardTitle>
            {isOwnProfile && (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/profile/edit/achievements">Edit</Link>
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {achievements.map((ach, idx) => (
              <div key={ach.id}>
                {idx > 0 && <Separator className="mb-4" />}
                <p className="font-medium text-sm text-text-primary">{ach.title}</p>
                {ach.year && <p className="text-xs text-text-secondary">{ach.year}</p>}
                {ach.description && <p className="text-xs text-text-light mt-1">{ach.description}</p>}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

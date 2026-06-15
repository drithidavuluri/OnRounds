export type { Database } from "./database";
export type {
  UserRole,
  AssociationType,
  AssociationStatus,
  AdminRole,
  PostCategory,
  PostVisibility,
  ConnectionStatus,
  NotificationType,
  DayOfWeek,
} from "./database";

import type { Database } from "./database";

// Convenience row types derived from the single source of truth
export type DoctorProfileRow = Database["public"]["Tables"]["doctor_profiles"]["Row"];
export type HospitalProfileRow = Database["public"]["Tables"]["hospital_profiles"]["Row"];
export type SpecializationRow = Database["public"]["Tables"]["specializations"]["Row"];
export type DoctorEducationRow = Database["public"]["Tables"]["doctor_education"]["Row"];
export type DoctorExperienceRow = Database["public"]["Tables"]["doctor_experience"]["Row"];
export type DoctorAchievementRow = Database["public"]["Tables"]["doctor_achievements"]["Row"];
export type AssociationRow = Database["public"]["Tables"]["doctor_hospital_associations"]["Row"];
export type OpdScheduleRow = Database["public"]["Tables"]["opd_schedules"]["Row"];
export type PostRow = Database["public"]["Tables"]["posts"]["Row"];
export type PostCommentRow = Database["public"]["Tables"]["post_comments"]["Row"];
export type NotificationRow = Database["public"]["Tables"]["notifications"]["Row"];
export type ConnectionRow = Database["public"]["Tables"]["doctor_connections"]["Row"];

// Enriched types with joined data (used in components)
export interface DoctorProfile extends DoctorProfileRow {
  specializations?: Array<SpecializationRow & { is_primary: boolean }>;
  education?: DoctorEducationRow[];
  experience?: DoctorExperienceRow[];
  achievements?: DoctorAchievementRow[];
  associations?: Association[];
}

export interface HospitalProfile extends HospitalProfileRow {
  facilities?: Database["public"]["Tables"]["hospital_facilities"]["Row"][];
  departments?: Database["public"]["Tables"]["departments"]["Row"][];
  specializations?: SpecializationRow[];
}

export interface Association extends AssociationRow {
  hospital_profiles?: HospitalProfileRow | null;
  opd_schedules?: OpdScheduleRow[];
}

export interface Post extends PostRow {
  doctor_profiles?: Pick<DoctorProfileRow, "id" | "full_name" | "slug" | "avatar_url" | "headline"> | null;
  post_media?: Database["public"]["Tables"]["post_media"]["Row"][];
  is_liked?: boolean;
}

export interface PostComment extends PostCommentRow {
  doctor_profiles?: Pick<DoctorProfileRow, "id" | "full_name" | "slug" | "avatar_url"> | null;
}

export interface Notification extends NotificationRow {
  actor?: Pick<DoctorProfileRow, "id" | "full_name" | "slug" | "avatar_url"> | null;
}

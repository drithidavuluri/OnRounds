// Required by @supabase/supabase-js GenericTable constraint
type Relationships = [];

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// Enums (matching migration)
export type UserRole = "doctor" | "hospital_admin";
export type AssociationType = "hospital_request" | "self_added";
export type AssociationStatus = "pending" | "approved" | "rejected";
export type AdminRole = "primary" | "secondary";
export type PostCategory =
  | "case_discussion"
  | "medical_news"
  | "research"
  | "conference"
  | "career"
  | "education"
  | "general"
  | "announcement";
export type PostVisibility = "public" | "connections" | "followers";
export type ConnectionStatus = "pending" | "accepted" | "rejected" | "blocked";
export type NotificationType =
  | "follow"
  | "connection_request"
  | "connection_accepted"
  | "post_like"
  | "post_comment"
  | "association_request"
  | "association_approved"
  | "association_rejected"
  | "mention";
export type DayOfWeek =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface Database {
  public: {
    Tables: {
      user_accounts: {
        Row: {
          id: string;
          email: string;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["user_accounts"]["Insert"]>;
        Relationships: Relationships;
      };

      doctor_profiles: {
        Row: {
          id: string;
          full_name: string;
          slug: string;
          headline: string | null;
          bio: string | null;
          avatar_url: string | null;
          cover_url: string | null;
          phone: string | null;
          location_city: string | null;
          location_area: string | null;
          registration_number: string | null;
          registration_council: string | null;
          years_of_experience: number | null;
          current_role: string | null;
          languages: string[] | null;
          is_profile_complete: boolean;
          is_verified: boolean;
          follower_count: number;
          following_count: number;
          connection_count: number;
          post_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          slug: string;
          headline?: string | null;
          bio?: string | null;
          avatar_url?: string | null;
          cover_url?: string | null;
          phone?: string | null;
          location_city?: string | null;
          location_area?: string | null;
          registration_number?: string | null;
          registration_council?: string | null;
          years_of_experience?: number | null;
          current_role?: string | null;
          languages?: string[] | null;
          is_profile_complete?: boolean;
          is_verified?: boolean;
          follower_count?: number;
          following_count?: number;
          connection_count?: number;
          post_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["doctor_profiles"]["Insert"]>;
        Relationships: Relationships;
      };

      specializations: {
        Row: { id: string; name: string };
        Insert: { id?: string; name: string };
        Update: Partial<Database["public"]["Tables"]["specializations"]["Insert"]>;
        Relationships: Relationships;
      };

      doctor_specializations: {
        Row: { doctor_id: string; specialization_id: string; is_primary: boolean };
        Insert: { doctor_id: string; specialization_id: string; is_primary?: boolean };
        Update: Partial<Database["public"]["Tables"]["doctor_specializations"]["Insert"]>;
        Relationships: Relationships;
      };

      doctor_education: {
        Row: {
          id: string;
          doctor_id: string;
          degree: string;
          institution: string;
          year_start: number | null;
          year_end: number | null;
          description: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          doctor_id: string;
          degree: string;
          institution: string;
          year_start?: number | null;
          year_end?: number | null;
          description?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["doctor_education"]["Insert"]>;
        Relationships: Relationships;
      };

      doctor_experience: {
        Row: {
          id: string;
          doctor_id: string;
          role: string;
          institution: string;
          location: string | null;
          year_start: number | null;
          year_end: number | null;
          is_current: boolean;
          description: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          doctor_id: string;
          role: string;
          institution: string;
          location?: string | null;
          year_start?: number | null;
          year_end?: number | null;
          is_current?: boolean;
          description?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["doctor_experience"]["Insert"]>;
        Relationships: Relationships;
      };

      doctor_achievements: {
        Row: {
          id: string;
          doctor_id: string;
          title: string;
          description: string | null;
          year: number | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          doctor_id: string;
          title: string;
          description?: string | null;
          year?: number | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["doctor_achievements"]["Insert"]>;
        Relationships: Relationships;
      };

      hospital_profiles: {
        Row: {
          id: string;
          slug: string;
          name: string;
          tagline: string | null;
          about: string | null;
          logo_url: string | null;
          cover_url: string | null;
          phone: string | null;
          email: string | null;
          website: string | null;
          address: string | null;
          city: string | null;
          area: string | null;
          pincode: string | null;
          google_maps_url: string | null;
          established_year: number | null;
          bed_count: number | null;
          is_verified: boolean;
          is_profile_complete: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          tagline?: string | null;
          about?: string | null;
          logo_url?: string | null;
          cover_url?: string | null;
          phone?: string | null;
          email?: string | null;
          website?: string | null;
          address?: string | null;
          city?: string | null;
          area?: string | null;
          pincode?: string | null;
          google_maps_url?: string | null;
          established_year?: number | null;
          bed_count?: number | null;
          is_verified?: boolean;
          is_profile_complete?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["hospital_profiles"]["Insert"]>;
        Relationships: Relationships;
      };

      hospital_admins: {
        Row: {
          user_id: string;
          hospital_id: string;
          role: AdminRole;
          created_at: string;
        };
        Insert: {
          user_id: string;
          hospital_id: string;
          role?: AdminRole;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["hospital_admins"]["Insert"]>;
        Relationships: Relationships;
      };

      departments: {
        Row: { id: string; name: string };
        Insert: { id?: string; name: string };
        Update: Partial<Database["public"]["Tables"]["departments"]["Insert"]>;
        Relationships: Relationships;
      };

      hospital_departments: {
        Row: { hospital_id: string; department_id: string };
        Insert: { hospital_id: string; department_id: string };
        Update: Partial<Database["public"]["Tables"]["hospital_departments"]["Insert"]>;
        Relationships: Relationships;
      };

      hospital_specializations: {
        Row: { hospital_id: string; specialization_id: string };
        Insert: { hospital_id: string; specialization_id: string };
        Update: Partial<Database["public"]["Tables"]["hospital_specializations"]["Insert"]>;
        Relationships: Relationships;
      };

      hospital_facilities: {
        Row: {
          id: string;
          hospital_id: string;
          name: string;
          icon: string | null;
          sort_order: number;
        };
        Insert: {
          id?: string;
          hospital_id: string;
          name: string;
          icon?: string | null;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["hospital_facilities"]["Insert"]>;
        Relationships: Relationships;
      };

      doctor_hospital_associations: {
        Row: {
          id: string;
          doctor_id: string;
          hospital_id: string | null;
          custom_hospital_name: string | null;
          association_type: AssociationType;
          status: AssociationStatus;
          department: string | null;
          designation: string | null;
          rejection_reason: string | null;
          requested_at: string;
          approved_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          doctor_id: string;
          hospital_id?: string | null;
          custom_hospital_name?: string | null;
          association_type: AssociationType;
          status?: AssociationStatus;
          department?: string | null;
          designation?: string | null;
          rejection_reason?: string | null;
          requested_at?: string;
          approved_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["doctor_hospital_associations"]["Insert"]>;
        Relationships: Relationships;
      };

      opd_schedules: {
        Row: {
          id: string;
          association_id: string;
          day_of_week: DayOfWeek;
          start_time: string;
          end_time: string;
          max_patients: number | null;
          fee: number | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          association_id: string;
          day_of_week: DayOfWeek;
          start_time: string;
          end_time: string;
          max_patients?: number | null;
          fee?: number | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["opd_schedules"]["Insert"]>;
        Relationships: Relationships;
      };

      posts: {
        Row: {
          id: string;
          author_id: string;
          content: string;
          category: PostCategory;
          visibility: PostVisibility;
          like_count: number;
          comment_count: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          author_id: string;
          content: string;
          category?: PostCategory;
          visibility?: PostVisibility;
          like_count?: number;
          comment_count?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["posts"]["Insert"]>;
        Relationships: Relationships;
      };

      post_media: {
        Row: {
          id: string;
          post_id: string;
          url: string;
          media_type: string;
          sort_order: number;
        };
        Insert: {
          id?: string;
          post_id: string;
          url: string;
          media_type?: string;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["post_media"]["Insert"]>;
        Relationships: Relationships;
      };

      post_likes: {
        Row: { post_id: string; doctor_id: string; created_at: string };
        Insert: { post_id: string; doctor_id: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["post_likes"]["Insert"]>;
        Relationships: Relationships;
      };

      post_comments: {
        Row: {
          id: string;
          post_id: string;
          author_id: string;
          content: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          post_id: string;
          author_id: string;
          content: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["post_comments"]["Insert"]>;
        Relationships: Relationships;
      };

      doctor_follows: {
        Row: { follower_id: string; following_id: string; created_at: string };
        Insert: { follower_id: string; following_id: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["doctor_follows"]["Insert"]>;
        Relationships: Relationships;
      };

      doctor_connections: {
        Row: {
          id: string;
          requester_id: string;
          addressee_id: string;
          status: ConnectionStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          requester_id: string;
          addressee_id: string;
          status?: ConnectionStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["doctor_connections"]["Insert"]>;
        Relationships: Relationships;
      };

      notifications: {
        Row: {
          id: string;
          recipient_id: string;
          actor_id: string | null;
          type: NotificationType;
          entity_id: string | null;
          entity_type: string | null;
          message: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          recipient_id: string;
          actor_id?: string | null;
          type: NotificationType;
          entity_id?: string | null;
          entity_type?: string | null;
          message: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["notifications"]["Insert"]>;
        Relationships: Relationships;
      };

      follows: {
        Row: {
          follower_id: string;
          following_id: string;
          created_at: string;
        };
        Insert: {
          follower_id: string;
          following_id: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["follows"]["Insert"]>;
        Relationships: Relationships;
      };

      connections: {
        Row: {
          id: string;
          requester_id: string;
          recipient_id: string;
          status: ConnectionStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          requester_id: string;
          recipient_id: string;
          status?: ConnectionStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["connections"]["Insert"]>;
        Relationships: Relationships;
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
    Enums: {
      user_role: UserRole;
      association_type: AssociationType;
      association_status: AssociationStatus;
      admin_role: AdminRole;
      post_category: PostCategory;
      post_visibility: PostVisibility;
      connection_status: ConnectionStatus;
      notification_type: NotificationType;
      day_of_week: DayOfWeek;
    };
  };
}

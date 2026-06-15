-- OnRounds — Row Level Security Policies
-- Run AFTER 001_initial_schema.sql

-- ============================================================
-- ENABLE RLS ON ALL TABLES
-- ============================================================
alter table user_accounts enable row level security;
alter table doctor_profiles enable row level security;
alter table doctor_specializations enable row level security;
alter table doctor_education enable row level security;
alter table doctor_experience enable row level security;
alter table doctor_achievements enable row level security;
alter table hospital_profiles enable row level security;
alter table hospital_admins enable row level security;
alter table hospital_departments enable row level security;
alter table hospital_specializations enable row level security;
alter table hospital_facilities enable row level security;
alter table doctor_hospital_associations enable row level security;
alter table opd_schedules enable row level security;
alter table posts enable row level security;
alter table post_media enable row level security;
alter table post_likes enable row level security;
alter table post_comments enable row level security;
alter table doctor_follows enable row level security;
alter table doctor_connections enable row level security;
alter table notifications enable row level security;

-- ============================================================
-- HELPER FUNCTIONS
-- ============================================================
create or replace function auth_uid() returns uuid as $$
  select auth.uid();
$$ language sql stable security definer;

create or replace function is_doctor() returns boolean as $$
  select exists (
    select 1 from user_accounts where id = auth.uid() and role = 'doctor'
  );
$$ language sql stable security definer;

create or replace function is_hospital_admin_of(p_hospital_id uuid) returns boolean as $$
  select exists (
    select 1 from hospital_admins where user_id = auth.uid() and hospital_id = p_hospital_id
  );
$$ language sql stable security definer;

-- ============================================================
-- USER_ACCOUNTS
-- ============================================================
create policy "user can read own account"
  on user_accounts for select using (id = auth.uid());

create policy "user can update own account"
  on user_accounts for update using (id = auth.uid());

-- ============================================================
-- DOCTOR_PROFILES — public read, owner write
-- ============================================================
create policy "anyone can read doctor profiles"
  on doctor_profiles for select using (true);

create policy "doctor can insert own profile"
  on doctor_profiles for insert with check (id = auth.uid());

create policy "doctor can update own profile"
  on doctor_profiles for update using (id = auth.uid());

-- ============================================================
-- DOCTOR_SPECIALIZATIONS
-- ============================================================
create policy "anyone can read doctor specializations"
  on doctor_specializations for select using (true);

create policy "doctor can manage own specializations"
  on doctor_specializations for all using (doctor_id = auth.uid());

-- ============================================================
-- DOCTOR_EDUCATION
-- ============================================================
create policy "anyone can read doctor education"
  on doctor_education for select using (true);

create policy "doctor can manage own education"
  on doctor_education for all using (doctor_id = auth.uid());

-- ============================================================
-- DOCTOR_EXPERIENCE
-- ============================================================
create policy "anyone can read doctor experience"
  on doctor_experience for select using (true);

create policy "doctor can manage own experience"
  on doctor_experience for all using (doctor_id = auth.uid());

-- ============================================================
-- DOCTOR_ACHIEVEMENTS
-- ============================================================
create policy "anyone can read doctor achievements"
  on doctor_achievements for select using (true);

create policy "doctor can manage own achievements"
  on doctor_achievements for all using (doctor_id = auth.uid());

-- ============================================================
-- HOSPITAL_PROFILES — public read, admin write
-- ============================================================
create policy "anyone can read hospital profiles"
  on hospital_profiles for select using (true);

create policy "hospital admin can insert hospital"
  on hospital_profiles for insert with check (
    exists (select 1 from user_accounts where id = auth.uid() and role = 'hospital_admin')
  );

create policy "hospital admin can update own hospital"
  on hospital_profiles for update using (is_hospital_admin_of(id));

-- ============================================================
-- HOSPITAL_ADMINS
-- ============================================================
create policy "hospital admin can read own admin rows"
  on hospital_admins for select using (user_id = auth.uid());

create policy "primary admin can insert admins"
  on hospital_admins for insert with check (
    exists (
      select 1 from hospital_admins ha
      where ha.user_id = auth.uid()
        and ha.hospital_id = hospital_id
        and ha.role = 'primary'
    )
  );

-- ============================================================
-- HOSPITAL_DEPARTMENTS, HOSPITAL_SPECIALIZATIONS, HOSPITAL_FACILITIES
-- ============================================================
create policy "anyone can read hospital departments"
  on hospital_departments for select using (true);

create policy "hospital admin can manage departments"
  on hospital_departments for all using (is_hospital_admin_of(hospital_id));

create policy "anyone can read hospital specializations"
  on hospital_specializations for select using (true);

create policy "hospital admin can manage specializations"
  on hospital_specializations for all using (is_hospital_admin_of(hospital_id));

create policy "anyone can read hospital facilities"
  on hospital_facilities for select using (true);

create policy "hospital admin can manage facilities"
  on hospital_facilities for all using (is_hospital_admin_of(hospital_id));

-- ============================================================
-- DOCTOR_HOSPITAL_ASSOCIATIONS
-- ============================================================
create policy "anyone can read approved associations"
  on doctor_hospital_associations for select using (
    status = 'approved' or doctor_id = auth.uid() or (
      hospital_id is not null and is_hospital_admin_of(hospital_id)
    )
  );

create policy "doctor can create association request"
  on doctor_hospital_associations for insert with check (doctor_id = auth.uid());

create policy "doctor can update own self-added association"
  on doctor_hospital_associations for update using (
    doctor_id = auth.uid() and association_type = 'self_added'
  );

create policy "hospital admin can approve or reject"
  on doctor_hospital_associations for update using (
    hospital_id is not null and is_hospital_admin_of(hospital_id)
  );

create policy "doctor can delete own association"
  on doctor_hospital_associations for delete using (doctor_id = auth.uid());

-- ============================================================
-- OPD_SCHEDULES
-- ============================================================
create policy "anyone can read opd schedules"
  on opd_schedules for select using (
    exists (
      select 1 from doctor_hospital_associations a
      where a.id = association_id and a.status = 'approved'
    )
  );

create policy "doctor can manage own opd schedules"
  on opd_schedules for all using (
    exists (
      select 1 from doctor_hospital_associations a
      where a.id = association_id and a.doctor_id = auth.uid()
    )
  );

-- ============================================================
-- POSTS
-- ============================================================
create policy "public posts visible to all"
  on posts for select using (
    visibility = 'public' and is_published = true
    or author_id = auth.uid()
  );

create policy "doctor can create posts"
  on posts for insert with check (author_id = auth.uid() and is_doctor());

create policy "doctor can update own posts"
  on posts for update using (author_id = auth.uid());

create policy "doctor can delete own posts"
  on posts for delete using (author_id = auth.uid());

-- ============================================================
-- POST_MEDIA
-- ============================================================
create policy "post media visible with post"
  on post_media for select using (
    exists (select 1 from posts p where p.id = post_id and (p.visibility = 'public' or p.author_id = auth.uid()))
  );

create policy "doctor can manage own post media"
  on post_media for all using (
    exists (select 1 from posts p where p.id = post_id and p.author_id = auth.uid())
  );

-- ============================================================
-- POST_LIKES
-- ============================================================
create policy "anyone can read likes"
  on post_likes for select using (true);

create policy "doctor can like posts"
  on post_likes for insert with check (doctor_id = auth.uid() and is_doctor());

create policy "doctor can unlike posts"
  on post_likes for delete using (doctor_id = auth.uid());

-- ============================================================
-- POST_COMMENTS
-- ============================================================
create policy "anyone can read comments on public posts"
  on post_comments for select using (
    exists (select 1 from posts p where p.id = post_id and (p.visibility = 'public' or p.author_id = auth.uid()))
  );

create policy "doctor can comment"
  on post_comments for insert with check (author_id = auth.uid() and is_doctor());

create policy "doctor can update own comment"
  on post_comments for update using (author_id = auth.uid());

create policy "doctor can delete own comment"
  on post_comments for delete using (author_id = auth.uid());

-- ============================================================
-- DOCTOR_FOLLOWS
-- ============================================================
create policy "anyone can read follows"
  on doctor_follows for select using (true);

create policy "doctor can follow"
  on doctor_follows for insert with check (follower_id = auth.uid() and is_doctor());

create policy "doctor can unfollow"
  on doctor_follows for delete using (follower_id = auth.uid());

-- ============================================================
-- DOCTOR_CONNECTIONS
-- ============================================================
create policy "connection parties can view"
  on doctor_connections for select using (
    requester_id = auth.uid() or addressee_id = auth.uid()
  );

create policy "doctor can send connection request"
  on doctor_connections for insert with check (requester_id = auth.uid() and is_doctor());

create policy "addressee can accept or reject"
  on doctor_connections for update using (
    addressee_id = auth.uid() or requester_id = auth.uid()
  );

create policy "either party can delete connection"
  on doctor_connections for delete using (
    requester_id = auth.uid() or addressee_id = auth.uid()
  );

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
create policy "user can read own notifications"
  on notifications for select using (recipient_id = auth.uid());

create policy "user can mark own notifications read"
  on notifications for update using (recipient_id = auth.uid());

-- service role insert allowed implicitly via bypass

-- ============================================================
-- STORAGE BUCKETS (run separately in Supabase dashboard or via API)
-- ============================================================
-- bucket: avatars       (public)
-- bucket: covers        (public)
-- bucket: post-media    (public)
-- bucket: hospital-logos (public)

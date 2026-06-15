-- OnRounds — Initial Schema Migration
-- Run this in the Supabase SQL editor (Dashboard → SQL Editor → New query)

-- ============================================================
-- EXTENSIONS
-- ============================================================
create extension if not exists "uuid-ossp";
create extension if not exists "pg_trgm";   -- for full-text search on names

-- ============================================================
-- ENUMS
-- ============================================================
create type user_role as enum ('doctor', 'hospital_admin');
create type association_type as enum ('hospital_request', 'self_added');
create type association_status as enum ('pending', 'approved', 'rejected');
create type admin_role as enum ('primary', 'secondary');
create type post_category as enum (
  'case_discussion', 'medical_news', 'research', 'conference',
  'career', 'education', 'general', 'announcement'
);
create type post_visibility as enum ('public', 'connections', 'followers');
create type connection_status as enum ('pending', 'accepted', 'rejected', 'blocked');
create type notification_type as enum (
  'follow', 'connection_request', 'connection_accepted',
  'post_like', 'post_comment', 'association_request',
  'association_approved', 'association_rejected', 'mention'
);
create type day_of_week as enum (
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
);

-- ============================================================
-- USER ACCOUNTS
-- ============================================================
create table user_accounts (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null unique,
  role        user_role not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ============================================================
-- SPECIALIZATIONS (lookup)
-- ============================================================
create table specializations (
  id    uuid primary key default uuid_generate_v4(),
  name  text not null unique
);

-- ============================================================
-- DOCTOR PROFILES
-- ============================================================
create table doctor_profiles (
  id                  uuid primary key references user_accounts(id) on delete cascade,
  full_name           text not null,
  slug                text not null unique,
  headline            text,
  bio                 text,
  avatar_url          text,
  cover_url           text,
  phone               text,
  location_city       text,
  location_area       text,
  registration_number text,
  registration_council text,
  years_of_experience integer,
  current_role        text,
  languages           text[],
  is_profile_complete boolean not null default false,
  is_verified         boolean not null default false,
  follower_count      integer not null default 0,
  following_count     integer not null default 0,
  connection_count    integer not null default 0,
  post_count          integer not null default 0,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index doctor_profiles_slug_idx on doctor_profiles(slug);
create index doctor_profiles_search_idx on doctor_profiles using gin(full_name gin_trgm_ops);

-- ============================================================
-- DOCTOR SPECIALIZATIONS (many-to-many)
-- ============================================================
create table doctor_specializations (
  doctor_id         uuid not null references doctor_profiles(id) on delete cascade,
  specialization_id uuid not null references specializations(id) on delete cascade,
  is_primary        boolean not null default false,
  primary key (doctor_id, specialization_id)
);

-- ============================================================
-- DOCTOR EDUCATION
-- ============================================================
create table doctor_education (
  id           uuid primary key default uuid_generate_v4(),
  doctor_id    uuid not null references doctor_profiles(id) on delete cascade,
  degree       text not null,
  institution  text not null,
  year_start   integer,
  year_end     integer,
  description  text,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now()
);

-- ============================================================
-- DOCTOR EXPERIENCE
-- ============================================================
create table doctor_experience (
  id            uuid primary key default uuid_generate_v4(),
  doctor_id     uuid not null references doctor_profiles(id) on delete cascade,
  role          text not null,
  institution   text not null,
  location      text,
  year_start    integer,
  year_end      integer,
  is_current    boolean not null default false,
  description   text,
  sort_order    integer not null default 0,
  created_at    timestamptz not null default now()
);

-- ============================================================
-- DOCTOR ACHIEVEMENTS
-- ============================================================
create table doctor_achievements (
  id          uuid primary key default uuid_generate_v4(),
  doctor_id   uuid not null references doctor_profiles(id) on delete cascade,
  title       text not null,
  description text,
  year        integer,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

-- ============================================================
-- HOSPITAL PROFILES
-- ============================================================
create table hospital_profiles (
  id                uuid primary key default uuid_generate_v4(),
  slug              text not null unique,
  name              text not null,
  tagline           text,
  about             text,
  logo_url          text,
  cover_url         text,
  phone             text,
  email             text,
  website           text,
  address           text,
  city              text,
  area              text,
  pincode           text,
  google_maps_url   text,
  established_year  integer,
  bed_count         integer,
  is_verified       boolean not null default false,
  is_profile_complete boolean not null default false,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index hospital_profiles_slug_idx on hospital_profiles(slug);
create index hospital_profiles_search_idx on hospital_profiles using gin(name gin_trgm_ops);

-- ============================================================
-- HOSPITAL ADMINS (many-to-many: one hospital, many admins)
-- ============================================================
create table hospital_admins (
  user_id     uuid not null references user_accounts(id) on delete cascade,
  hospital_id uuid not null references hospital_profiles(id) on delete cascade,
  role        admin_role not null default 'primary',
  created_at  timestamptz not null default now(),
  primary key (user_id, hospital_id)
);

-- ============================================================
-- DEPARTMENTS (lookup)
-- ============================================================
create table departments (
  id    uuid primary key default uuid_generate_v4(),
  name  text not null unique
);

-- ============================================================
-- HOSPITAL DEPARTMENTS (many-to-many)
-- ============================================================
create table hospital_departments (
  hospital_id   uuid not null references hospital_profiles(id) on delete cascade,
  department_id uuid not null references departments(id) on delete cascade,
  primary key (hospital_id, department_id)
);

-- ============================================================
-- HOSPITAL SPECIALIZATIONS (many-to-many)
-- ============================================================
create table hospital_specializations (
  hospital_id       uuid not null references hospital_profiles(id) on delete cascade,
  specialization_id uuid not null references specializations(id) on delete cascade,
  primary key (hospital_id, specialization_id)
);

-- ============================================================
-- HOSPITAL FACILITIES
-- ============================================================
create table hospital_facilities (
  id          uuid primary key default uuid_generate_v4(),
  hospital_id uuid not null references hospital_profiles(id) on delete cascade,
  name        text not null,
  icon        text,
  sort_order  integer not null default 0
);

-- ============================================================
-- DOCTOR-HOSPITAL ASSOCIATIONS
-- ============================================================
create table doctor_hospital_associations (
  id                    uuid primary key default uuid_generate_v4(),
  doctor_id             uuid not null references doctor_profiles(id) on delete cascade,
  hospital_id           uuid references hospital_profiles(id) on delete set null,
  custom_hospital_name  text,   -- required when hospital_id is null (self_added)
  association_type      association_type not null,
  status                association_status not null default 'pending',
  department            text,
  designation           text,
  rejection_reason      text,
  requested_at          timestamptz not null default now(),
  approved_at           timestamptz,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now(),
  constraint assoc_hospital_required check (
    (association_type = 'self_added' and custom_hospital_name is not null) or
    (association_type = 'hospital_request' and hospital_id is not null)
  )
);

create index assoc_doctor_idx on doctor_hospital_associations(doctor_id);
create index assoc_hospital_idx on doctor_hospital_associations(hospital_id);

-- ============================================================
-- OPD SCHEDULES (linked to an association)
-- ============================================================
create table opd_schedules (
  id              uuid primary key default uuid_generate_v4(),
  association_id  uuid not null references doctor_hospital_associations(id) on delete cascade,
  day_of_week     day_of_week not null,
  start_time      time not null,
  end_time        time not null,
  max_patients    integer,
  fee             numeric(10,2),
  notes           text,
  created_at      timestamptz not null default now()
);

create index opd_association_idx on opd_schedules(association_id);

-- ============================================================
-- POSTS
-- ============================================================
create table posts (
  id            uuid primary key default uuid_generate_v4(),
  author_id     uuid not null references doctor_profiles(id) on delete cascade,
  content       text not null,
  category      post_category not null default 'general',
  visibility    post_visibility not null default 'public',
  like_count    integer not null default 0,
  comment_count integer not null default 0,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index posts_author_idx on posts(author_id);
create index posts_created_idx on posts(created_at desc);

-- ============================================================
-- POST MEDIA
-- ============================================================
create table post_media (
  id          uuid primary key default uuid_generate_v4(),
  post_id     uuid not null references posts(id) on delete cascade,
  url         text not null,
  media_type  text not null default 'image',
  sort_order  integer not null default 0
);

-- ============================================================
-- POST LIKES
-- ============================================================
create table post_likes (
  post_id    uuid not null references posts(id) on delete cascade,
  doctor_id  uuid not null references doctor_profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, doctor_id)
);

-- ============================================================
-- POST COMMENTS
-- ============================================================
create table post_comments (
  id          uuid primary key default uuid_generate_v4(),
  post_id     uuid not null references posts(id) on delete cascade,
  author_id   uuid not null references doctor_profiles(id) on delete cascade,
  content     text not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index comments_post_idx on post_comments(post_id);

-- ============================================================
-- DOCTOR FOLLOWS (asymmetric: follower → following)
-- ============================================================
create table doctor_follows (
  follower_id  uuid not null references doctor_profiles(id) on delete cascade,
  following_id uuid not null references doctor_profiles(id) on delete cascade,
  created_at   timestamptz not null default now(),
  primary key (follower_id, following_id),
  constraint no_self_follow check (follower_id != following_id)
);

-- ============================================================
-- DOCTOR CONNECTIONS (bidirectional, requires acceptance)
-- ============================================================
create table doctor_connections (
  id           uuid primary key default uuid_generate_v4(),
  requester_id uuid not null references doctor_profiles(id) on delete cascade,
  addressee_id uuid not null references doctor_profiles(id) on delete cascade,
  status       connection_status not null default 'pending',
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  constraint no_self_connect check (requester_id != addressee_id),
  constraint unique_connection unique (requester_id, addressee_id)
);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
create table notifications (
  id            uuid primary key default uuid_generate_v4(),
  recipient_id  uuid not null references user_accounts(id) on delete cascade,
  actor_id      uuid references user_accounts(id) on delete set null,
  type          notification_type not null,
  entity_id     uuid,
  entity_type   text,
  message       text not null,
  is_read       boolean not null default false,
  created_at    timestamptz not null default now()
);

create index notifications_recipient_idx on notifications(recipient_id, created_at desc);

-- ============================================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================================
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger user_accounts_updated_at before update on user_accounts
  for each row execute procedure update_updated_at_column();
create trigger doctor_profiles_updated_at before update on doctor_profiles
  for each row execute procedure update_updated_at_column();
create trigger hospital_profiles_updated_at before update on hospital_profiles
  for each row execute procedure update_updated_at_column();
create trigger associations_updated_at before update on doctor_hospital_associations
  for each row execute procedure update_updated_at_column();
create trigger posts_updated_at before update on posts
  for each row execute procedure update_updated_at_column();
create trigger comments_updated_at before update on post_comments
  for each row execute procedure update_updated_at_column();
create trigger connections_updated_at before update on doctor_connections
  for each row execute procedure update_updated_at_column();

-- ============================================================
-- POST LIKE COUNTER TRIGGERS
-- ============================================================
create or replace function increment_post_like_count()
returns trigger as $$
begin
  update posts set like_count = like_count + 1 where id = new.post_id;
  return new;
end;
$$ language plpgsql;

create or replace function decrement_post_like_count()
returns trigger as $$
begin
  update posts set like_count = greatest(like_count - 1, 0) where id = old.post_id;
  return old;
end;
$$ language plpgsql;

create trigger after_like_insert after insert on post_likes
  for each row execute procedure increment_post_like_count();
create trigger after_like_delete after delete on post_likes
  for each row execute procedure decrement_post_like_count();

-- ============================================================
-- COMMENT COUNTER TRIGGERS
-- ============================================================
create or replace function increment_post_comment_count()
returns trigger as $$
begin
  update posts set comment_count = comment_count + 1 where id = new.post_id;
  return new;
end;
$$ language plpgsql;

create or replace function decrement_post_comment_count()
returns trigger as $$
begin
  update posts set comment_count = greatest(comment_count - 1, 0) where id = old.post_id;
  return old;
end;
$$ language plpgsql;

create trigger after_comment_insert after insert on post_comments
  for each row execute procedure increment_post_comment_count();
create trigger after_comment_delete after delete on post_comments
  for each row execute procedure decrement_post_comment_count();

-- ============================================================
-- FOLLOW/UNFOLLOW COUNTER TRIGGERS
-- ============================================================
create or replace function on_follow_insert()
returns trigger as $$
begin
  update doctor_profiles set following_count = following_count + 1 where id = new.follower_id;
  update doctor_profiles set follower_count = follower_count + 1 where id = new.following_id;
  return new;
end;
$$ language plpgsql;

create or replace function on_follow_delete()
returns trigger as $$
begin
  update doctor_profiles set following_count = greatest(following_count - 1, 0) where id = old.follower_id;
  update doctor_profiles set follower_count = greatest(follower_count - 1, 0) where id = old.following_id;
  return old;
end;
$$ language plpgsql;

create trigger after_follow_insert after insert on doctor_follows
  for each row execute procedure on_follow_insert();
create trigger after_follow_delete after delete on doctor_follows
  for each row execute procedure on_follow_delete();

-- ============================================================
-- POST COUNT TRIGGER ON DOCTOR PROFILE
-- ============================================================
create or replace function on_post_publish()
returns trigger as $$
begin
  if new.is_published = true and (old is null or old.is_published = false) then
    update doctor_profiles set post_count = post_count + 1 where id = new.author_id;
  elsif new.is_published = false and old.is_published = true then
    update doctor_profiles set post_count = greatest(post_count - 1, 0) where id = new.author_id;
  end if;
  return new;
end;
$$ language plpgsql;

create or replace function on_post_delete()
returns trigger as $$
begin
  if old.is_published = true then
    update doctor_profiles set post_count = greatest(post_count - 1, 0) where id = old.author_id;
  end if;
  return old;
end;
$$ language plpgsql;

create trigger after_post_insert after insert on posts
  for each row execute procedure on_post_publish();
create trigger after_post_update after update on posts
  for each row execute procedure on_post_publish();
create trigger after_post_delete after delete on posts
  for each row execute procedure on_post_delete();

-- ============================================================
-- AUTH TRIGGER: auto-create user_account on signup
-- ============================================================
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into user_accounts (id, email, role)
  values (
    new.id,
    new.email,
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'doctor')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

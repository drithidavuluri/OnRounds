# Supabase Setup Instructions

## Step 1 — Create a Supabase Project

1. Go to https://supabase.com and create a free account
2. Create a new project (choose the closest region, e.g. ap-south-1 for India)
3. Wait for the project to initialize (~2 minutes)

## Step 2 — Get your API Keys

From the Supabase Dashboard → Project Settings → API:
- Copy `Project URL` → paste as `NEXT_PUBLIC_SUPABASE_URL` in `.env.local`
- Copy `anon public` key → paste as `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`
- Copy `service_role` key → paste as `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`

## Step 3 — Run Migrations

Go to Supabase Dashboard → SQL Editor → New Query.

Run the following files **in order**:

1. `migrations/001_initial_schema.sql` — creates all tables, enums, triggers
2. `migrations/002_rls_policies.sql` — enables RLS and creates all policies
3. `migrations/003_seed_data.sql` — inserts specializations, hospitals, doctors, posts

## Step 4 — Create Storage Buckets

Go to Supabase Dashboard → Storage → New Bucket:

| Bucket Name     | Public? |
|----------------|---------|
| `avatars`       | Yes     |
| `covers`        | Yes     |
| `post-media`    | Yes     |
| `hospital-logos`| Yes     |

For each public bucket, go to Policies → Add Policy → "Give users access to own folder":
- Allow `SELECT` for all (public read)
- Allow `INSERT`/`UPDATE`/`DELETE` where `auth.uid()::text = (storage.foldername(name))[1]`

## Step 5 — Create Seed Doctor Accounts (Optional, for local dev)

After running 003_seed_data.sql, the two seed doctor UUIDs are:
- `44444444-0000-0000-0000-000000000001` — dr.arjun.sharma@onrounds.dev
- `44444444-0000-0000-0000-000000000002` — dr.priya.nair@onrounds.dev
- Password for both: `OnRounds@2024`

If the SQL insert into auth.users fails (permissions), create them via:
Supabase Dashboard → Authentication → Users → Add User

Then update the UUIDs in `003_seed_data.sql` to match what Supabase assigned, and re-run the doctor_profiles section only.

## Step 6 — Set up .env.local

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Step 7 — Run the App

```bash
npm run dev
```

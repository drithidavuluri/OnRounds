-- OnRounds — Seed Data
-- Run AFTER 001 and 002 migrations.
-- NOTE: This inserts directly into auth.users (bypasses signup flow).
-- Use the Supabase SQL editor with service role access.

-- ============================================================
-- SPECIALIZATIONS
-- ============================================================
insert into specializations (id, name) values
  ('11111111-0000-0000-0000-000000000001', 'Cardiology'),
  ('11111111-0000-0000-0000-000000000002', 'Neurology'),
  ('11111111-0000-0000-0000-000000000003', 'Orthopedics'),
  ('11111111-0000-0000-0000-000000000004', 'Pediatrics'),
  ('11111111-0000-0000-0000-000000000005', 'Gynecology & Obstetrics'),
  ('11111111-0000-0000-0000-000000000006', 'Dermatology'),
  ('11111111-0000-0000-0000-000000000007', 'Oncology'),
  ('11111111-0000-0000-0000-000000000008', 'Radiology'),
  ('11111111-0000-0000-0000-000000000009', 'Psychiatry'),
  ('11111111-0000-0000-0000-000000000010', 'Gastroenterology'),
  ('11111111-0000-0000-0000-000000000011', 'Nephrology'),
  ('11111111-0000-0000-0000-000000000012', 'Pulmonology'),
  ('11111111-0000-0000-0000-000000000013', 'Endocrinology'),
  ('11111111-0000-0000-0000-000000000014', 'Rheumatology'),
  ('11111111-0000-0000-0000-000000000015', 'Ophthalmology'),
  ('11111111-0000-0000-0000-000000000016', 'ENT (Otolaryngology)'),
  ('11111111-0000-0000-0000-000000000017', 'Urology'),
  ('11111111-0000-0000-0000-000000000018', 'General Surgery'),
  ('11111111-0000-0000-0000-000000000019', 'Emergency Medicine'),
  ('11111111-0000-0000-0000-000000000020', 'Anesthesiology')
on conflict (name) do nothing;

-- ============================================================
-- DEPARTMENTS
-- ============================================================
insert into departments (id, name) values
  ('22222222-0000-0000-0000-000000000001', 'Cardiology'),
  ('22222222-0000-0000-0000-000000000002', 'Neurology'),
  ('22222222-0000-0000-0000-000000000003', 'Orthopedics'),
  ('22222222-0000-0000-0000-000000000004', 'Pediatrics'),
  ('22222222-0000-0000-0000-000000000005', 'Gynecology & Obstetrics'),
  ('22222222-0000-0000-0000-000000000006', 'Dermatology'),
  ('22222222-0000-0000-0000-000000000007', 'Oncology'),
  ('22222222-0000-0000-0000-000000000008', 'Radiology & Imaging'),
  ('22222222-0000-0000-0000-000000000009', 'Psychiatry & Mental Health'),
  ('22222222-0000-0000-0000-000000000010', 'Gastroenterology'),
  ('22222222-0000-0000-0000-000000000011', 'Nephrology & Urology'),
  ('22222222-0000-0000-0000-000000000012', 'Pulmonology'),
  ('22222222-0000-0000-0000-000000000013', 'Emergency & Critical Care'),
  ('22222222-0000-0000-0000-000000000014', 'General Surgery'),
  ('22222222-0000-0000-0000-000000000015', 'Ophthalmology'),
  ('22222222-0000-0000-0000-000000000016', 'ENT')
on conflict (name) do nothing;

-- ============================================================
-- HOSPITAL PROFILES
-- ============================================================
insert into hospital_profiles (
  id, slug, name, tagline, about,
  phone, email, website,
  address, city, area, pincode,
  established_year, bed_count,
  is_verified, is_profile_complete
) values
(
  '33333333-0000-0000-0000-000000000001',
  'apollo-hospitals-jubilee-hills',
  'Apollo Hospitals, Jubilee Hills',
  'Touching Lives, Adding Years',
  'Apollo Hospitals, Jubilee Hills is one of the flagship hospitals of the Apollo Hospitals Group, offering comprehensive multi-specialty care with cutting-edge technology and world-class infrastructure. With over 30 years of healthcare excellence in Hyderabad, we are committed to providing compassionate, high-quality medical care.',
  '+91 40 2360 7777',
  'info.jubileeHills@apollohospitals.com',
  'https://www.apollohospitals.com',
  'Plot No. 1, Film Nagar, Jubilee Hills',
  'Hyderabad',
  'Jubilee Hills',
  '500033',
  1988,
  700,
  true,
  true
),
(
  '33333333-0000-0000-0000-000000000002',
  'yashoda-hospitals-somajiguda',
  'Yashoda Hospitals, Somajiguda',
  'Care Beyond Measure',
  'Yashoda Hospitals Somajiguda is a leading multi-specialty tertiary care hospital in Hyderabad. Known for excellence in cardiac sciences, neurosciences, and organ transplantation, Yashoda has served the Hyderabad community for over two decades with compassionate, patient-centered care.',
  '+91 40 4567 4567',
  'info@yashodahospitals.com',
  'https://www.yashodahospitals.com',
  'Alexander Road, Behind Pantaloons, Somajiguda',
  'Hyderabad',
  'Somajiguda',
  '500082',
  2000,
  550,
  true,
  true
)
on conflict do nothing;

-- ============================================================
-- HOSPITAL DEPARTMENTS
-- ============================================================
insert into hospital_departments (hospital_id, department_id) values
  ('33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000001'),
  ('33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000002'),
  ('33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000003'),
  ('33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000004'),
  ('33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000005'),
  ('33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000007'),
  ('33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000013'),
  ('33333333-0000-0000-0000-000000000001', '22222222-0000-0000-0000-000000000014'),
  ('33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000001'),
  ('33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000002'),
  ('33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000003'),
  ('33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000010'),
  ('33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000011'),
  ('33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000012'),
  ('33333333-0000-0000-0000-000000000002', '22222222-0000-0000-0000-000000000013')
on conflict do nothing;

-- ============================================================
-- HOSPITAL SPECIALIZATIONS
-- ============================================================
insert into hospital_specializations (hospital_id, specialization_id) values
  ('33333333-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000001'),
  ('33333333-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000002'),
  ('33333333-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000003'),
  ('33333333-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000007'),
  ('33333333-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000004'),
  ('33333333-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000001'),
  ('33333333-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000002'),
  ('33333333-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000010'),
  ('33333333-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000011'),
  ('33333333-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000017')
on conflict do nothing;

-- ============================================================
-- HOSPITAL FACILITIES
-- ============================================================
insert into hospital_facilities (hospital_id, name, sort_order) values
  ('33333333-0000-0000-0000-000000000001', '24/7 Emergency Care', 1),
  ('33333333-0000-0000-0000-000000000001', 'ICU & Critical Care', 2),
  ('33333333-0000-0000-0000-000000000001', 'Cath Lab', 3),
  ('33333333-0000-0000-0000-000000000001', 'MRI & CT Scan', 4),
  ('33333333-0000-0000-0000-000000000001', 'Robotic Surgery', 5),
  ('33333333-0000-0000-0000-000000000001', 'Blood Bank', 6),
  ('33333333-0000-0000-0000-000000000001', 'Pharmacy (24x7)', 7),
  ('33333333-0000-0000-0000-000000000001', 'International Patient Services', 8),
  ('33333333-0000-0000-0000-000000000002', '24/7 Emergency Care', 1),
  ('33333333-0000-0000-0000-000000000002', 'Cardiac Surgery Suite', 2),
  ('33333333-0000-0000-0000-000000000002', 'Neuro ICU', 3),
  ('33333333-0000-0000-0000-000000000002', 'PET-CT Scan', 4),
  ('33333333-0000-0000-0000-000000000002', 'Dialysis Unit', 5),
  ('33333333-0000-0000-0000-000000000002', 'Bone Marrow Transplant Unit', 6),
  ('33333333-0000-0000-0000-000000000002', 'Blood Bank', 7),
  ('33333333-0000-0000-0000-000000000002', 'Ambulance Service', 8);

-- ============================================================
-- SEED DOCTOR ACCOUNTS (bypass email confirmation)
-- NOTE: replace password hashes if needed; use Supabase Admin API to create real users
-- These are placeholder UUIDs — replace with real auth.users IDs after creating accounts
-- via Supabase Auth Admin panel or the Auth API.
--
-- For local development: use Supabase Dashboard → Authentication → Users → Add User
-- Email: dr.arjun.sharma@onrounds.dev  / Password: OnRounds@2024
-- Email: dr.priya.nair@onrounds.dev    / Password: OnRounds@2024
--
-- Then update the UUIDs below to match what Supabase assigned.
-- ============================================================

-- We use a do block so this is safe to re-run and can be skipped if using real auth
do $$
declare
  v_doctor1_id uuid := '44444444-0000-0000-0000-000000000001';
  v_doctor2_id uuid := '44444444-0000-0000-0000-000000000002';
begin
  -- Only insert if not already present (idempotent)
  if not exists (select 1 from user_accounts where id = v_doctor1_id) then

    -- Insert into auth.users (requires service role)
    insert into auth.users (
      id, email, encrypted_password, email_confirmed_at,
      raw_user_meta_data, created_at, updated_at,
      aud, role
    ) values (
      v_doctor1_id,
      'dr.arjun.sharma@onrounds.dev',
      crypt('OnRounds@2024', gen_salt('bf')),
      now(),
      '{"role": "doctor"}'::jsonb,
      now(), now(),
      'authenticated', 'authenticated'
    ) on conflict (id) do nothing;

    -- user_accounts row created by trigger; insert manually if trigger not present
    insert into user_accounts (id, email, role)
    values (v_doctor1_id, 'dr.arjun.sharma@onrounds.dev', 'doctor')
    on conflict (id) do nothing;

  end if;

  if not exists (select 1 from user_accounts where id = v_doctor2_id) then

    insert into auth.users (
      id, email, encrypted_password, email_confirmed_at,
      raw_user_meta_data, created_at, updated_at,
      aud, role
    ) values (
      v_doctor2_id,
      'dr.priya.nair@onrounds.dev',
      crypt('OnRounds@2024', gen_salt('bf')),
      now(),
      '{"role": "doctor"}'::jsonb,
      now(), now(),
      'authenticated', 'authenticated'
    ) on conflict (id) do nothing;

    insert into user_accounts (id, email, role)
    values (v_doctor2_id, 'dr.priya.nair@onrounds.dev', 'doctor')
    on conflict (id) do nothing;

  end if;
end $$;

-- ============================================================
-- DOCTOR PROFILES
-- ============================================================
insert into doctor_profiles (
  id, full_name, slug, headline, bio,
  phone, location_city, location_area,
  registration_number, registration_council,
  years_of_experience, doctor_role,
  languages, is_profile_complete, is_verified,
  follower_count, following_count, connection_count
) values
(
  '44444444-0000-0000-0000-000000000001',
  'Dr. Arjun Sharma',
  'dr-arjun-sharma',
  'Senior Cardiologist | Interventional Cardiology | 15+ Years Experience',
  'I am an interventional cardiologist with over 15 years of experience in diagnosing and treating complex cardiovascular conditions. My passion lies in minimally invasive cardiac procedures and cardiac rehabilitation. I have performed over 3000 coronary angioplasties and am committed to advancing cardiac care in Hyderabad.

I believe in a patient-first approach, combining evidence-based medicine with compassionate care. My clinical interests include complex PCI, structural heart disease, and preventive cardiology.',
  '+91 98765 43210',
  'Hyderabad',
  'Jubilee Hills',
  'MCI-2008-HY-0042',
  'Telangana Medical Council',
  15,
  'Senior Consultant Cardiologist',
  ARRAY['English', 'Hindi', 'Telugu'],
  true,
  true,
  120,
  45,
  89
),
(
  '44444444-0000-0000-0000-000000000002',
  'Dr. Priya Nair',
  'dr-priya-nair',
  'Neurologist | Epilepsy Specialist | Stroke Care | 12 Years Experience',
  'I am a neurologist specializing in epilepsy management and acute stroke care. With 12 years of clinical experience, I have worked in leading hospitals across Kerala and Hyderabad, managing complex neurological disorders including epilepsy, Parkinson''s disease, multiple sclerosis, and stroke.

I completed my DM Neurology from NIMHANS, Bangalore, and have been part of several clinical trials in epilepsy drug research. I am passionate about patient education and improving neurological care access in Telangana.',
  '+91 98765 43211',
  'Hyderabad',
  'Somajiguda',
  'KMC-2011-NR-0217',
  'Kerala Medical Council',
  12,
  'Consultant Neurologist',
  ARRAY['English', 'Malayalam', 'Hindi', 'Telugu'],
  true,
  true,
  98,
  62,
  73
)
on conflict (id) do nothing;

-- ============================================================
-- DOCTOR SPECIALIZATIONS
-- ============================================================
insert into doctor_specializations (doctor_id, specialization_id, is_primary) values
  ('44444444-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000001', true),   -- Cardiology (primary)
  ('44444444-0000-0000-0000-000000000001', '11111111-0000-0000-0000-000000000019', false),  -- Emergency Medicine
  ('44444444-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000002', true),   -- Neurology (primary)
  ('44444444-0000-0000-0000-000000000002', '11111111-0000-0000-0000-000000000009', false)   -- Psychiatry
on conflict do nothing;

-- ============================================================
-- DOCTOR EDUCATION
-- ============================================================
insert into doctor_education (id, doctor_id, degree, institution, year_start, year_end, sort_order) values
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000001', 'DM Cardiology', 'AIIMS New Delhi', 2006, 2009, 1),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000001', 'MD Internal Medicine', 'Osmania Medical College, Hyderabad', 2003, 2006, 2),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000001', 'MBBS', 'Osmania Medical College, Hyderabad', 1997, 2003, 3),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000002', 'DM Neurology', 'NIMHANS, Bangalore', 2009, 2012, 1),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000002', 'MD General Medicine', 'Government Medical College, Kozhikode', 2006, 2009, 2),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000002', 'MBBS', 'Government Medical College, Kozhikode', 2000, 2006, 3);

-- ============================================================
-- DOCTOR EXPERIENCE
-- ============================================================
insert into doctor_experience (id, doctor_id, role, institution, location, year_start, year_end, is_current, sort_order) values
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000001', 'Senior Consultant Cardiologist', 'Apollo Hospitals, Jubilee Hills', 'Hyderabad', 2018, null, true, 1),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000001', 'Consultant Cardiologist', 'Yashoda Hospitals, Somajiguda', 'Hyderabad', 2013, 2018, false, 2),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000001', 'Assistant Professor & Cardiologist', 'Nizam''s Institute of Medical Sciences', 'Hyderabad', 2009, 2013, false, 3),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000002', 'Consultant Neurologist', 'Yashoda Hospitals, Somajiguda', 'Hyderabad', 2019, null, true, 1),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000002', 'Associate Neurologist', 'Apollo Hospitals, Jubilee Hills', 'Hyderabad', 2015, 2019, false, 2),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000002', 'Junior Neurologist', 'Amrita Institute of Medical Sciences', 'Kochi', 2012, 2015, false, 3);

-- ============================================================
-- DOCTOR ACHIEVEMENTS
-- ============================================================
insert into doctor_achievements (id, doctor_id, title, description, year, sort_order) values
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000001', 'Best Cardiologist Award — Telangana Medical Council', 'Recognized for excellence in interventional cardiology and patient outcomes', 2022, 1),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000001', 'Fellowship — American College of Cardiology (FACC)', 'International fellowship for outstanding contributions to cardiac care', 2018, 2),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000001', '3000+ Complex PCI Procedures', 'Milestone in coronary angioplasty with 98.5% procedural success rate', 2023, 3),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000002', 'Young Neurologist Award — Indian Academy of Neurology', 'Awarded for research contributions in epilepsy pharmacotherapy', 2019, 1),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000002', 'Principal Investigator — LEVETIRACETAM-AP Trial', 'Multi-center clinical trial on levetiracetam in Asian populations', 2021, 2),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000002', 'Published 18 Peer-Reviewed Papers', 'Research in epilepsy, stroke rehabilitation, and neurodegenerative diseases', 2023, 3);

-- ============================================================
-- DOCTOR-HOSPITAL ASSOCIATIONS
-- ============================================================
insert into doctor_hospital_associations (
  id, doctor_id, hospital_id, association_type, status,
  department, designation, approved_at
) values
(
  '55555555-0000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000001',
  '33333333-0000-0000-0000-000000000001',
  'hospital_request',
  'approved',
  'Cardiology',
  'Senior Consultant Cardiologist',
  now() - interval '2 years'
),
(
  '55555555-0000-0000-0000-000000000002',
  '44444444-0000-0000-0000-000000000001',
  '33333333-0000-0000-0000-000000000002',
  'hospital_request',
  'approved',
  'Cardiology',
  'Visiting Cardiologist',
  now() - interval '1 year'
),
(
  '55555555-0000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000002',
  '33333333-0000-0000-0000-000000000002',
  'hospital_request',
  'approved',
  'Neurology',
  'Consultant Neurologist',
  now() - interval '18 months'
),
(
  '55555555-0000-0000-0000-000000000004',
  '44444444-0000-0000-0000-000000000002',
  '33333333-0000-0000-0000-000000000001',
  'hospital_request',
  'approved',
  'Neurology',
  'Visiting Neurologist',
  now() - interval '6 months'
)
on conflict (id) do nothing;

-- ============================================================
-- OPD SCHEDULES
-- ============================================================
insert into opd_schedules (association_id, day_of_week, start_time, end_time, max_patients, fee) values
  -- Dr. Arjun @ Apollo
  ('55555555-0000-0000-0000-000000000001', 'monday',    '09:00', '13:00', 20, 800.00),
  ('55555555-0000-0000-0000-000000000001', 'wednesday', '09:00', '13:00', 20, 800.00),
  ('55555555-0000-0000-0000-000000000001', 'friday',    '14:00', '18:00', 15, 800.00),
  -- Dr. Arjun @ Yashoda (visiting)
  ('55555555-0000-0000-0000-000000000002', 'tuesday',   '10:00', '13:00', 12, 700.00),
  ('55555555-0000-0000-0000-000000000002', 'saturday',  '09:00', '12:00', 12, 700.00),
  -- Dr. Priya @ Yashoda
  ('55555555-0000-0000-0000-000000000003', 'monday',    '14:00', '18:00', 16, 750.00),
  ('55555555-0000-0000-0000-000000000003', 'thursday',  '09:00', '13:00', 18, 750.00),
  ('55555555-0000-0000-0000-000000000003', 'saturday',  '09:00', '12:00', 12, 750.00),
  -- Dr. Priya @ Apollo (visiting)
  ('55555555-0000-0000-0000-000000000004', 'wednesday', '14:00', '17:00', 10, 800.00),
  ('55555555-0000-0000-0000-000000000004', 'friday',    '09:00', '12:00', 10, 800.00);

-- ============================================================
-- SAMPLE POSTS
-- ============================================================
insert into posts (id, author_id, content, category, visibility, is_published) values
(
  '66666666-0000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000001',
  'Excited to share that we successfully performed a complex bifurcation PCI on a 68-year-old patient with triple vessel disease yesterday at Apollo Hospitals. The patient is doing well and is expected to be discharged in 2 days. Modern interventional cardiology has truly transformed outcomes for high-risk patients.

Key takeaway: IVUS-guided complex PCI significantly reduces the risk of stent failure in bifurcation lesions. Happy to discuss the technique in the comments!

#Cardiology #InterventionalCardiology #PCI #PatientCare',
  'case_discussion',
  'public',
  true
),
(
  '66666666-0000-0000-0000-000000000002',
  '44444444-0000-0000-0000-000000000001',
  'Important update for cardiologists: The new ESC 2024 guidelines on atrial fibrillation management have some significant changes worth noting:

1. NOAC-first approach is now strongly recommended over warfarin for most patients
2. Early rhythm control strategy (within 12 months of diagnosis) shows mortality benefit
3. Integrated AF care model — involving cardiologists, GPs, and nurses — is now Class I

This changes how we approach AF management significantly. Who else has read the new guidelines?

#AFib #Cardiology #ESCGuidelines #ClinicalPractice',
  'medical_news',
  'public',
  true
),
(
  '66666666-0000-0000-0000-000000000003',
  '44444444-0000-0000-0000-000000000002',
  'Case discussion: 32-year-old female presenting with new-onset seizures, MRI showing cortical dysplasia in the right temporal lobe.

We diagnosed focal cortical dysplasia (FCD Type IIb) confirmed on 3T MRI with dedicated epilepsy protocol. Started on levetiracetam 1000mg BD — seizure-free at 3-month follow-up.

Key learning: Always request dedicated epilepsy MRI protocol (thin cuts, FLAIR, T2) when evaluating new-onset seizures — standard brain MRI misses up to 30% of FCD cases.

Anyone seen similar presentations? What''s your first-line AED choice for FCD?

#Neurology #Epilepsy #FocalCorticalDysplasia #CaseDicussion',
  'case_discussion',
  'public',
  true
),
(
  '66666666-0000-0000-0000-000000000004',
  '44444444-0000-0000-0000-000000000002',
  'Thrilled to announce that our paper "Levetiracetam vs Valproate in South Asian Epilepsy Patients: A Multi-Center Randomized Trial" has been accepted for publication in Epilepsia journal!

Key findings:
- Levetiracetam showed non-inferior seizure control vs Valproate (82% vs 84% seizure-free at 1 year)
- Significantly better tolerability profile for LEV in our population
- No significant weight gain or hormonal effects with LEV — crucial for young women

This is a 3-year effort and I am grateful to all co-investigators and patients who participated.

#Neurology #Epilepsy #Research #ClinicalTrial #Levetiracetam',
  'research',
  'public',
  true
);

-- ============================================================
-- FOLLOWS (Dr. Arjun follows Dr. Priya and vice versa)
-- ============================================================
insert into doctor_follows (follower_id, following_id) values
  ('44444444-0000-0000-0000-000000000001', '44444444-0000-0000-0000-000000000002'),
  ('44444444-0000-0000-0000-000000000002', '44444444-0000-0000-0000-000000000001')
on conflict do nothing;

-- Update counters manually (triggers would handle this on real inserts)
update doctor_profiles set follower_count = 1, following_count = 1
where id in (
  '44444444-0000-0000-0000-000000000001',
  '44444444-0000-0000-0000-000000000002'
);

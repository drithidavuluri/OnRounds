-- OnRounds — Seed File 004: New Doctor & Hospital Profiles
-- Run AFTER 003_seed_data.sql.
-- Adds: Dr. Davuluri Yashwanth, Dr. Harishritha Paladugu,
--        Dr. Charitha Nadella, Dr. Kunal Nadella
-- New hospitals: Aurelia Multispeciality, Serene Crest Medical Centre, XYZ Multispeciality

-- ============================================================
-- NEW SPECIALIZATIONS (General Medicine not in 003)
-- ============================================================
insert into specializations (id, name) values
  ('11111111-0000-0000-0000-000000000021', 'General Medicine'),
  ('11111111-0000-0000-0000-000000000022', 'General Surgery')
on conflict (name) do nothing;

-- ============================================================
-- NEW DEPARTMENT
-- ============================================================
insert into departments (id, name) values
  ('22222222-0000-0000-0000-000000000017', 'General Medicine'),
  ('22222222-0000-0000-0000-000000000018', 'General Surgery')
on conflict (name) do nothing;

-- ============================================================
-- NEW HOSPITAL PROFILES
-- ============================================================
insert into hospital_profiles (
  id, slug, name, tagline, about,
  phone, address, city, area, pincode,
  established_year, bed_count,
  is_verified, is_profile_complete
) values
(
  '33333333-0000-0000-0000-000000000003',
  'aurelia-multispeciality-hospital',
  'Aurelia Multispeciality Hospital',
  'Advanced Care, Compassionate Hearts',
  'Aurelia Multispeciality Hospital is a modern tertiary care facility in Madhapur, Hyderabad. We offer a full spectrum of surgical and medical services across multiple specialties, with a focus on minimally invasive techniques, patient safety, and personalised care. Our team of experienced consultants and dedicated support staff work together to deliver outstanding clinical outcomes.',
  '+91 40 4455 6677',
  'Plot 42, Hi-Tech City Road, Madhapur',
  'Hyderabad',
  'Madhapur',
  '500081',
  2015,
  180,
  false,
  true
),
(
  '33333333-0000-0000-0000-000000000004',
  'serene-crest-medical-centre',
  'Serene Crest Medical Centre',
  'Your Health, Our Priority',
  'Serene Crest Medical Centre is a community-focused multispecialty clinic in Gachibowli, Hyderabad. We provide comprehensive outpatient and inpatient medical services with an emphasis on preventive healthcare, chronic disease management, and patient education. Our environment is designed to be calm, accessible, and patient-friendly.',
  '+91 40 6677 8899',
  '12-B, Knowledge City Road, Gachibowli',
  'Hyderabad',
  'Gachibowli',
  '500032',
  2018,
  90,
  false,
  true
),
(
  '33333333-0000-0000-0000-000000000005',
  'xyz-multispeciality-hospital',
  'XYZ Multispeciality Hospital',
  'Trusted Care for Every Patient',
  'XYZ Multispeciality Hospital is a growing multispecialty hospital in Hyderabad offering a wide range of medical and surgical services. Our multidisciplinary team is committed to evidence-based care, patient well-being, and continuous quality improvement.',
  '+91 40 9988 7766',
  '5th Floor, Infotech Park, Kondapur Road',
  'Hyderabad',
  'Kondapur',
  '500084',
  2017,
  150,
  false,
  true
)
on conflict (id) do nothing;

-- Departments for new hospitals
insert into hospital_departments (hospital_id, department_id) values
  ('33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000014'), -- General Surgery
  ('33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000018'), -- General Surgery (new)
  ('33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000017'), -- General Medicine (new)
  ('33333333-0000-0000-0000-000000000003', '22222222-0000-0000-0000-000000000013'), -- Emergency & Critical Care
  ('33333333-0000-0000-0000-000000000004', '22222222-0000-0000-0000-000000000017'), -- General Medicine
  ('33333333-0000-0000-0000-000000000004', '22222222-0000-0000-0000-000000000004'), -- Pediatrics
  ('33333333-0000-0000-0000-000000000005', '22222222-0000-0000-0000-000000000014'), -- General Surgery
  ('33333333-0000-0000-0000-000000000005', '22222222-0000-0000-0000-000000000017'), -- General Medicine
  ('33333333-0000-0000-0000-000000000005', '22222222-0000-0000-0000-000000000001')  -- Cardiology
on conflict do nothing;

insert into hospital_specializations (hospital_id, specialization_id) values
  ('33333333-0000-0000-0000-000000000003', '11111111-0000-0000-0000-000000000018'), -- General Surgery
  ('33333333-0000-0000-0000-000000000003', '11111111-0000-0000-0000-000000000021'), -- General Medicine
  ('33333333-0000-0000-0000-000000000003', '11111111-0000-0000-0000-000000000019'), -- Emergency Medicine
  ('33333333-0000-0000-0000-000000000004', '11111111-0000-0000-0000-000000000021'), -- General Medicine
  ('33333333-0000-0000-0000-000000000004', '11111111-0000-0000-0000-000000000004'), -- Pediatrics
  ('33333333-0000-0000-0000-000000000005', '11111111-0000-0000-0000-000000000018'), -- General Surgery
  ('33333333-0000-0000-0000-000000000005', '11111111-0000-0000-0000-000000000021'), -- General Medicine
  ('33333333-0000-0000-0000-000000000005', '11111111-0000-0000-0000-000000000001')  -- Cardiology
on conflict do nothing;

-- ============================================================
-- NEW DOCTOR AUTH ACCOUNTS
-- Email/password for all four: OnRounds@2024
-- If this block fails due to auth permissions, create these
-- manually in Supabase Dashboard → Authentication → Users,
-- then update the UUIDs below to match.
-- ============================================================
do $$
declare
  v_d3 uuid := '44444444-0000-0000-0000-000000000003'; -- Yashwanth
  v_d4 uuid := '44444444-0000-0000-0000-000000000004'; -- Harishritha
  v_d5 uuid := '44444444-0000-0000-0000-000000000005'; -- Charitha
  v_d6 uuid := '44444444-0000-0000-0000-000000000006'; -- Kunal
begin

  if not exists (select 1 from user_accounts where id = v_d3) then
    insert into auth.users (id, email, encrypted_password, email_confirmed_at, raw_user_meta_data, created_at, updated_at, aud, role)
    values (v_d3, 'dr.yashwanth.davuluri@onrounds.dev', crypt('OnRounds@2024', gen_salt('bf')), now(), '{"role":"doctor"}'::jsonb, now(), now(), 'authenticated', 'authenticated')
    on conflict (id) do nothing;
    insert into user_accounts (id, email, role) values (v_d3, 'dr.yashwanth.davuluri@onrounds.dev', 'doctor') on conflict (id) do nothing;
  end if;

  if not exists (select 1 from user_accounts where id = v_d4) then
    insert into auth.users (id, email, encrypted_password, email_confirmed_at, raw_user_meta_data, created_at, updated_at, aud, role)
    values (v_d4, 'dr.harishritha.paladugu@onrounds.dev', crypt('OnRounds@2024', gen_salt('bf')), now(), '{"role":"doctor"}'::jsonb, now(), now(), 'authenticated', 'authenticated')
    on conflict (id) do nothing;
    insert into user_accounts (id, email, role) values (v_d4, 'dr.harishritha.paladugu@onrounds.dev', 'doctor') on conflict (id) do nothing;
  end if;

  if not exists (select 1 from user_accounts where id = v_d5) then
    insert into auth.users (id, email, encrypted_password, email_confirmed_at, raw_user_meta_data, created_at, updated_at, aud, role)
    values (v_d5, 'dr.charitha.nadella@onrounds.dev', crypt('OnRounds@2024', gen_salt('bf')), now(), '{"role":"doctor"}'::jsonb, now(), now(), 'authenticated', 'authenticated')
    on conflict (id) do nothing;
    insert into user_accounts (id, email, role) values (v_d5, 'dr.charitha.nadella@onrounds.dev', 'doctor') on conflict (id) do nothing;
  end if;

  if not exists (select 1 from user_accounts where id = v_d6) then
    insert into auth.users (id, email, encrypted_password, email_confirmed_at, raw_user_meta_data, created_at, updated_at, aud, role)
    values (v_d6, 'dr.kunal.nadella@onrounds.dev', crypt('OnRounds@2024', gen_salt('bf')), now(), '{"role":"doctor"}'::jsonb, now(), now(), 'authenticated', 'authenticated')
    on conflict (id) do nothing;
    insert into user_accounts (id, email, role) values (v_d6, 'dr.kunal.nadella@onrounds.dev', 'doctor') on conflict (id) do nothing;
  end if;

end $$;

-- ============================================================
-- DOCTOR PROFILES
-- ============================================================
insert into doctor_profiles (
  id, full_name, slug, headline, bio,
  location_city, location_area,
  years_of_experience, current_role,
  languages, is_profile_complete, is_verified,
  follower_count, following_count, connection_count
) values
(
  '44444444-0000-0000-0000-000000000003',
  'Dr. Davuluri Yashwanth',
  'dr-davuluri-yashwanth',
  'General Surgeon | MBBS | MS General Surgery',
  'I am a general surgeon with a strong interest in patient-centred surgical care, minimally invasive techniques, and evidence-based practice. My surgical training has equipped me to manage a broad range of elective and emergency surgical conditions, and I am committed to ensuring that every patient receives individualised attention and clear communication throughout their care journey.

Beyond clinical work, I am deeply interested in medical education and believe that continuous learning is fundamental to good surgical practice. I regularly engage with the latest literature and enjoy discussing clinical cases with colleagues to improve outcomes and share learning.',
  'Hyderabad',
  'Madhapur',
  5,
  'General Surgeon',
  ARRAY['English', 'Telugu', 'Hindi'],
  true,
  false,
  0, 0, 0
),
(
  '44444444-0000-0000-0000-000000000004',
  'Dr. Harishritha Paladugu',
  'dr-harishritha-paladugu',
  'General Physician | MBBS | MD General Medicine',
  'I am a general physician with a focus on preventive healthcare, accurate diagnosis, and long-term patient management. I strongly believe that consistent follow-up and patient education are as important as clinical treatment, and I aim to build a trusted relationship with each patient I care for.

I am particularly interested in managing chronic conditions such as diabetes, hypertension, and thyroid disorders, with a preventive and lifestyle-focused approach. I am also passionate about medical education and enjoy mentoring junior doctors and medical students in their clinical reasoning skills.',
  'Hyderabad',
  'Gachibowli',
  4,
  'General Physician',
  ARRAY['English', 'Telugu', 'Hindi'],
  true,
  false,
  0, 0, 0
),
(
  '44444444-0000-0000-0000-000000000005',
  'Dr. Charitha Nadella',
  'dr-charitha-nadella',
  'Emergency Medicine Physician | MBBS | Emergency Care',
  'I am an emergency medicine physician with experience managing acute and life-threatening conditions across all age groups. I thrive in fast-paced clinical environments and am committed to delivering timely, safe, and effective emergency care.

My training at Siddhartha Medical College gave me a strong foundation in clinical medicine, and working in the emergency department has sharpened my skills in triage, resuscitation, trauma management, and acute care. I believe that emergency medicine is the frontline of healthcare and take that responsibility seriously.',
  'Hyderabad',
  'Jubilee Hills',
  4,
  'Emergency Medicine Physician',
  ARRAY['English', 'Telugu', 'Hindi'],
  true,
  false,
  0, 0, 0
),
(
  '44444444-0000-0000-0000-000000000006',
  'Dr. Kunal Nadella',
  'dr-kunal-nadella',
  'General Surgeon & Cardiologist | MBBS | MS General Surgery | DM Cardiology',
  'I am a dual-trained general surgeon and cardiologist with a background in both surgical and medical management of complex conditions. My training spans general surgery at D.Y. Patil Medical College and a super-specialisation in cardiology from Sawai Man Singh Medical College, Jaipur.

I am particularly interested in the intersection of cardiac surgery and general surgery, and in delivering evidence-based care for patients with complex co-morbidities. I am committed to ongoing learning and collaboration with multi-disciplinary teams to achieve the best possible patient outcomes.',
  'Hyderabad',
  'Kondapur',
  7,
  'Consultant Surgeon & Cardiologist',
  ARRAY['English', 'Telugu', 'Hindi'],
  true,
  false,
  0, 0, 0
)
on conflict (id) do nothing;

-- ============================================================
-- DOCTOR SPECIALIZATIONS
-- ============================================================
insert into doctor_specializations (doctor_id, specialization_id, is_primary) values
  -- Yashwanth: General Surgery (primary), General Medicine (secondary)
  ('44444444-0000-0000-0000-000000000003', '11111111-0000-0000-0000-000000000018', true),
  ('44444444-0000-0000-0000-000000000003', '11111111-0000-0000-0000-000000000021', false),
  -- Harishritha: General Medicine (primary)
  ('44444444-0000-0000-0000-000000000004', '11111111-0000-0000-0000-000000000021', true),
  -- Charitha: Emergency Medicine (primary)
  ('44444444-0000-0000-0000-000000000005', '11111111-0000-0000-0000-000000000019', true),
  -- Kunal: General Surgery (primary), Cardiology (secondary)
  ('44444444-0000-0000-0000-000000000006', '11111111-0000-0000-0000-000000000018', true),
  ('44444444-0000-0000-0000-000000000006', '11111111-0000-0000-0000-000000000001', false)
on conflict do nothing;

-- ============================================================
-- DOCTOR EDUCATION
-- ============================================================
insert into doctor_education (id, doctor_id, degree, institution, description, year_start, year_end, sort_order) values
  -- Yashwanth
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000003', 'MS General Surgery', 'Dr. NTR University of Health Sciences, Vijayawada', 'Field of Study: General Surgery', 2019, 2022, 1),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000003', 'MBBS', 'All India Institute of Medical Sciences, Bhopal', 'Field of Study: Medicine and Surgery', 2013, 2019, 2),
  -- Harishritha
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000004', 'MD General Medicine', 'Sri Ramachandra Institute of Higher Education and Research, Chennai', 'Field of Study: General Medicine', 2020, 2023, 1),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000004', 'MBBS', 'Guntur Medical College, Guntur', 'Field of Study: Medicine and Surgery', 2014, 2020, 2),
  -- Charitha
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000005', 'MBBS', 'Siddhartha Medical College, Vijayawada', 'Field of Study: Medicine and Surgery', 2014, 2020, 1),
  -- Kunal
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000006', 'DM Cardiology', 'Sawai Man Singh Medical College, Jaipur', 'Super Specialisation in Cardiology', 2022, 2025, 1),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000006', 'MS General Surgery', 'Dr. D.Y. Patil Medical College, Navi Mumbai', 'Field of Study: General Surgery', 2017, 2020, 2),
  (uuid_generate_v4(), '44444444-0000-0000-0000-000000000006', 'MBBS', 'Siddhartha Medical College, Vijayawada', 'Field of Study: Medicine and Surgery', 2011, 2017, 3);

-- ============================================================
-- DOCTOR-HOSPITAL ASSOCIATIONS
-- ============================================================
insert into doctor_hospital_associations (
  id, doctor_id, hospital_id, association_type, status,
  department, designation, approved_at
) values
-- Yashwanth @ Aurelia (primary)
(
  '55555555-0000-0000-0000-000000000005',
  '44444444-0000-0000-0000-000000000003',
  '33333333-0000-0000-0000-000000000003',
  'hospital_request', 'approved',
  'General Surgery', 'Consultant General Surgeon',
  now() - interval '2 years'
),
-- Yashwanth @ XYZ Multispeciality
(
  '55555555-0000-0000-0000-000000000006',
  '44444444-0000-0000-0000-000000000003',
  '33333333-0000-0000-0000-000000000005',
  'hospital_request', 'approved',
  'General Surgery', 'Consultant General Surgeon',
  now() - interval '1 year'
),
-- Harishritha @ Serene Crest (primary)
(
  '55555555-0000-0000-0000-000000000007',
  '44444444-0000-0000-0000-000000000004',
  '33333333-0000-0000-0000-000000000004',
  'hospital_request', 'approved',
  'General Medicine', 'Consultant General Physician',
  now() - interval '2 years'
),
-- Harishritha @ XYZ Multispeciality
(
  '55555555-0000-0000-0000-000000000008',
  '44444444-0000-0000-0000-000000000004',
  '33333333-0000-0000-0000-000000000005',
  'hospital_request', 'approved',
  'General Medicine', 'Consultant General Physician',
  now() - interval '1 year'
),
-- Charitha @ Apollo Jubilee Hills
(
  '55555555-0000-0000-0000-000000000009',
  '44444444-0000-0000-0000-000000000005',
  '33333333-0000-0000-0000-000000000001',
  'hospital_request', 'approved',
  'Emergency & Critical Care', 'Emergency Medicine Physician',
  now() - interval '3 years'
),
-- Kunal @ XYZ Multispeciality
(
  '55555555-0000-0000-0000-000000000010',
  '44444444-0000-0000-0000-000000000006',
  '33333333-0000-0000-0000-000000000005',
  'hospital_request', 'approved',
  'General Surgery', 'Consultant Surgeon & Cardiologist',
  now() - interval '6 months'
)
on conflict (id) do nothing;

-- ============================================================
-- OPD SCHEDULES
-- ============================================================
insert into opd_schedules (association_id, day_of_week, start_time, end_time, max_patients, fee) values
  -- Yashwanth @ Aurelia
  ('55555555-0000-0000-0000-000000000005', 'monday',    '10:00', '13:00', 15, 600.00),
  ('55555555-0000-0000-0000-000000000005', 'wednesday', '16:00', '19:00', 12, 600.00),
  ('55555555-0000-0000-0000-000000000005', 'saturday',  '10:00', '14:00', 18, 600.00),
  -- Yashwanth @ XYZ
  ('55555555-0000-0000-0000-000000000006', 'tuesday',   '11:00', '14:00', 10, 550.00),
  ('55555555-0000-0000-0000-000000000006', 'thursday',  '16:00', '19:00', 10, 550.00),
  -- Harishritha @ Serene Crest
  ('55555555-0000-0000-0000-000000000007', 'tuesday',   '09:00', '12:00', 15, 500.00),
  ('55555555-0000-0000-0000-000000000007', 'thursday',  '17:00', '20:00', 12, 500.00),
  ('55555555-0000-0000-0000-000000000007', 'saturday',  '09:00', '13:00', 18, 500.00),
  -- Harishritha @ XYZ
  ('55555555-0000-0000-0000-000000000008', 'monday',    '14:00', '17:00', 10, 450.00),
  ('55555555-0000-0000-0000-000000000008', 'wednesday', '10:00', '13:00', 10, 450.00),
  -- Charitha @ Apollo
  ('55555555-0000-0000-0000-000000000009', 'monday',    '08:00', '14:00', 20, 700.00),
  ('55555555-0000-0000-0000-000000000009', 'wednesday', '08:00', '14:00', 20, 700.00),
  ('55555555-0000-0000-0000-000000000009', 'friday',    '08:00', '14:00', 20, 700.00),
  -- Kunal @ XYZ
  ('55555555-0000-0000-0000-000000000010', 'tuesday',   '10:00', '13:00', 12, 650.00),
  ('55555555-0000-0000-0000-000000000010', 'friday',    '15:00', '18:00', 10, 650.00),
  ('55555555-0000-0000-0000-000000000010', 'saturday',  '10:00', '13:00', 12, 650.00);

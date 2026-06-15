export const SPECIALIZATIONS = [
  "General Surgery",
  "General Medicine",
  "Cardiology",
  "Dermatology",
  "Orthopaedics",
  "Paediatrics",
  "Neurology",
  "ENT",
  "Gynaecology",
  "Radiology",
  "Psychiatry",
  "Ophthalmology",
  "Urology",
  "Oncology",
  "Nephrology",
  "Pulmonology",
  "Endocrinology",
  "Gastroenterology",
  "Rheumatology",
  "Anaesthesiology",
] as const;

export const DEPARTMENTS = [
  "General Surgery",
  "General Medicine",
  "Cardiology",
  "Neurology",
  "Orthopaedics",
  "Paediatrics",
  "Dermatology",
  "ENT",
  "Gynaecology",
  "Surgery",
  "Radiology",
  "Diagnostic Medicine",
  "Psychiatry",
  "Ophthalmology",
  "Urology",
  "Oncology",
] as const;

export const POST_CATEGORIES = [
  "Medical Awareness",
  "Education",
  "Career Experience",
  "Research Update",
  "Case Discussion",
  "Hospital Update",
  "Conference or Event",
  "General Professional Update",
] as const;

export const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export const CURRENT_ROLES = [
  "Medical Student",
  "Intern",
  "Resident",
  "Postgraduate Student",
  "Junior Resident",
  "Senior Resident",
  "Registrar",
  "Consultant",
  "Senior Consultant",
  "General Surgeon",
  "General Physician",
  "Specialist",
  "Associate Professor",
  "Professor",
  "Head of Department",
  "Other",
] as const;

export const STORAGE_BUCKETS = {
  PROFILE_PHOTOS: "profile-photos",
  COVER_PHOTOS: "cover-photos",
  HOSPITAL_LOGOS: "hospital-logos",
  HOSPITAL_COVERS: "hospital-covers",
  POST_MEDIA: "post-media",
  ACHIEVEMENT_MEDIA: "achievement-media",
} as const;

export const FILE_SIZE_LIMITS = {
  PROFILE_PHOTO: 5 * 1024 * 1024,    // 5 MB
  COVER_PHOTO: 8 * 1024 * 1024,      // 8 MB
  POST_IMAGE: 8 * 1024 * 1024,       // 8 MB
  ACHIEVEMENT_IMAGE: 8 * 1024 * 1024, // 8 MB
} as const;

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"] as const;

export const DEFAULT_TIMEZONE = "Asia/Kolkata";

export const APP_NAME = "OnRounds";
export const APP_TAGLINE = "Where medicine connects.";
export const APP_DESCRIPTION =
  "The professional network built for medicine. Connect with doctors, discover hospitals, share professional updates, and build your presence in the medical community.";

export const MEDICAL_DISCLAIMER =
  "This content is for general informational purposes and is not a substitute for professional medical advice.";
export const PATIENT_PRIVACY_REMINDER =
  "Do not share patient-identifying information, confidential records, or content that violates medical privacy.";

export const HYDERABAD_AREAS = [
  "Madhapur",
  "Gachibowli",
  "Kondapur",
  "Jubilee Hills",
  "Banjara Hills",
  "Hitech City",
  "Begumpet",
  "Secunderabad",
  "Kukatpally",
  "Ameerpet",
  "Dilsukhnagar",
  "LB Nagar",
  "Uppal",
  "Miyapur",
  "Nizampet",
] as const;

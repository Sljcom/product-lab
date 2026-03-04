export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: ProfileInsert;
        Update: ProfileUpdate;
        Relationships: [];
      };
      resumes: {
        Row: Resume;
        Insert: ResumeInsert;
        Update: ResumeUpdate;
        Relationships: [];
      };
      tailorings: {
        Row: Tailoring;
        Insert: TailoringInsert;
        Update: TailoringUpdate;
        Relationships: [];
      };
      anonymous_usage: {
        Row: AnonymousUsage;
        Insert: AnonymousUsageInsert;
        Update: AnonymousUsageUpdate;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export interface Profile {
  id: string;
  name: string | null;
  email: string;
  subscription: SubscriptionTier;
  stripe_customer_id: string | null;
  free_uses_count: number;
  free_uses_reset: string;
  created_at: string;
  updated_at: string;
}

export type ProfileInsert = Omit<Profile, "created_at" | "updated_at" | "free_uses_count" | "free_uses_reset"> & {
  free_uses_count?: number;
  free_uses_reset?: string;
  created_at?: string;
  updated_at?: string;
};

export type ProfileUpdate = Partial<Omit<Profile, "id" | "created_at">>;

export type SubscriptionTier = "free" | "pro_monthly" | "pro_annual" | "pro_lifetime";

export interface Resume {
  id: string;
  user_id: string;
  name: string;
  raw_text: string;
  parsed_data: ParsedResume | null;
  file_url: string | null;
  created_at: string;
  updated_at: string;
}

export type ResumeInsert = Omit<Resume, "id" | "created_at" | "updated_at"> & {
  id?: string;
  created_at?: string;
  updated_at?: string;
};

export type ResumeUpdate = Partial<Omit<Resume, "id" | "user_id" | "created_at">>;

export interface Tailoring {
  id: string;
  user_id: string | null;
  resume_id: string | null;
  session_token: string | null;
  job_title: string | null;
  company_name: string | null;
  jd_text: string;
  original_score: number;
  tailored_score: number;
  original_text: string;
  tailored_text: string;
  keywords: KeywordAnalysis | null;
  created_at: string;
}

export type TailoringInsert = Omit<Tailoring, "id" | "created_at"> & {
  id?: string;
  created_at?: string;
};

export type TailoringUpdate = Partial<Omit<Tailoring, "id" | "created_at">>;

export interface AnonymousUsage {
  id: string;
  session_token: string;
  month: string;
  use_count: number;
  created_at: string;
}

export type AnonymousUsageInsert = Omit<AnonymousUsage, "id" | "created_at" | "use_count"> & {
  id?: string;
  use_count?: number;
  created_at?: string;
};

export type AnonymousUsageUpdate = Partial<Pick<AnonymousUsage, "use_count">>;

export interface ParsedResume {
  contactInfo: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    website?: string;
  };
  summary?: string;
  experience: WorkExperience[];
  education: Education[];
  skills: string[];
  certifications: string[];
  rawSections: Record<string, string>;
}

export interface WorkExperience {
  title: string;
  company: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location?: string;
  graduationDate?: string;
  gpa?: string;
  details?: string[];
}

export interface KeywordAnalysis {
  matched: string[];
  missing: string[];
  added: string[];
}

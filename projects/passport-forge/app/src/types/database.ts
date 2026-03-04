export type ProductCategory =
  | "textile"
  | "footwear"
  | "leather"
  | "ceramics"
  | "jewelry"
  | "accessories"
  | "other";

export type ComplianceStatus = "draft" | "non_compliant" | "partial" | "compliant";
export type ProductStatus = "draft" | "published";
export type PlanType = "free" | "pro" | "studio";
export type SubscriptionStatus = "active" | "past_due" | "canceled" | "trialing";

export interface MaterialEntry {
  name: string;
  percentage: number;
  origin_country: string;
  supplier?: string;
  certification?: string;
}

export interface CareInstructions {
  preset: string[];
  custom: string;
}

export interface Dimensions {
  length?: number;
  width?: number;
  height?: number;
  unit: "cm" | "in";
}

export interface ComplianceDetail {
  field: string;
  status: "compliant" | "warning" | "missing";
  message: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  brand_name: string;
  brand_description: string | null;
  brand_logo_url: string | null;
  brand_website: string | null;
  brand_accent_color: string | null;
  default_country: string | null;
  onboarding_completed: boolean;
  plan: PlanType;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  profile_id: string;
  name: string;
  slug: string;
  description: string | null;
  category: ProductCategory;
  sku: string | null;
  photos: string[];
  materials: MaterialEntry[];
  manufacturing_country: string | null;
  manufacturing_city: string | null;
  origin_story: string | null;
  care_instructions: CareInstructions | null;
  repair_guidance: string | null;
  end_of_life: string | null;
  weight_grams: number | null;
  dimensions: Dimensions | null;
  certifications: string[];
  compliance_status: ComplianceStatus;
  compliance_details: ComplianceDetail[];
  status: ProductStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Scan {
  id: string;
  product_id: string;
  scanned_at: string;
  country: string | null;
  user_agent: string | null;
  referrer: string | null;
}

export interface Subscription {
  id: string;
  profile_id: string;
  stripe_subscription_id: string;
  stripe_price_id: string;
  plan: "pro" | "studio";
  status: SubscriptionStatus;
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at">;
        Update: Partial<Omit<Profile, "id" | "created_at" | "updated_at">>;
      };
      products: {
        Row: Product;
        Insert: Omit<Product, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Product, "id" | "profile_id" | "created_at" | "updated_at">>;
      };
      scans: {
        Row: Scan;
        Insert: Omit<Scan, "id">;
        Update: never;
      };
      subscriptions: {
        Row: Subscription;
        Insert: Omit<Subscription, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Subscription, "id" | "profile_id" | "created_at" | "updated_at">>;
      };
    };
  };
}

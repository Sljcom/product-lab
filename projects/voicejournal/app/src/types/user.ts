export type SubscriptionTier = "free" | "premium";

export interface Profile {
  id: string;
  display_name: string | null;
  subscription_tier: SubscriptionTier;
  stripe_customer_id: string | null;
  entries_this_week: number;
  created_at: string;
  updated_at: string;
}

export interface UserSession {
  id: string;
  email: string;
  profile: Profile | null;
}

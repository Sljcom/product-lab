export type SubscriptionTier = "free" | "pro" | "team";

export interface UserProfile {
  id: string;
  display_name: string | null;
  subscription_tier: SubscriptionTier;
  subscription_expires_at: string | null;
  stripe_customer_id: string | null;
  daily_generations_used: number;
  daily_generations_reset_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionStatus {
  tier: SubscriptionTier;
  expiresAt: string | null;
  isActive: boolean;
}

export interface GenerationLimits {
  used: number;
  max: number;
  resetsAt: string;
}

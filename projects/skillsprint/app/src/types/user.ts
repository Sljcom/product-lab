export type SubscriptionTier = "free" | "pro";

export interface UserProfile {
  id: string;
  display_name: string;
  total_xp: number;
  level: number;
  current_streak: number;
  longest_streak: number;
  last_session_date: string | null;
  streak_freezes: number;
  subscription_tier: SubscriptionTier;
  stripe_customer_id: string | null;
  created_at: string;
  updated_at: string;
}

export const FREE_TIER_SPRINT_LIMIT = 3;

export const PRO_PRICE_MONTHLY = 3.99;
export const PRO_PRICE_YEARLY = 29.99;

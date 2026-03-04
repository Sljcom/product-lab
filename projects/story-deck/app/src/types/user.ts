export type SubscriptionTier = "free" | "pro";

export interface UserProfile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  subscription_tier: SubscriptionTier;
  story_count: number;
  created_at: string;
}

// Free tier limits
export const FREE_STORY_LIMIT = 3;
export const FREE_NODE_LIMIT = 10;

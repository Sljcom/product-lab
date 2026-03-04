export type SubscriptionTier = 'free' | 'pro';

export interface UserProfile {
  id: string;
  username?: string;
  display_name?: string;
  bio?: string;
  subscription_tier: SubscriptionTier;
  subscription_status?: string;
  prompt_count: number;
  is_public_profile: boolean;
  created_at: string;
}

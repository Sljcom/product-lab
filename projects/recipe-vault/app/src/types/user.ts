export type SubscriptionTier = 'free' | 'pro';

export interface Profile {
  id: string;
  email: string;
  tier: SubscriptionTier;
  proUntil?: Date | string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface User {
  id: string;
  email?: string;
  profile?: Profile;
}

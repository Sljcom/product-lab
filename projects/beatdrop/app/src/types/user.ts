export type SubscriptionTier = "free" | "pro" | "creator";

export interface Profile {
  id: string;
  displayName: string;
  avatarUrl: string;
  createdAt: string;
  subscriptionTier: SubscriptionTier;
}

export interface AuthUser {
  id: string;
  email: string;
  profile: Profile;
}

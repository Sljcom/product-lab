export type SubscriptionTier = "free" | "pro";

export interface UserProfile {
  id: string;
  email: string;
  displayName: string | null;
  subscriptionTier: SubscriptionTier;
  proExpiresAt: string | null;
  generationCount: number;
  createdAt: string;
}

export interface WordList {
  id: string;
  userId: string;
  name: string;
  theme: string;
  words: string[];
  createdAt: string;
  updatedAt: string;
}

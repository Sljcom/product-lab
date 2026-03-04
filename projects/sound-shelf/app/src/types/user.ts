export interface UserProfile {
  id: string;
  email: string;
  username: string;
  displayName: string | null;
  createdAt: string;
}

export type SubscriptionPlan = "free" | "pro" | "business";
export type SubscriptionStatus = "active" | "canceled" | "past_due";

export interface Subscription {
  id: string;
  userId: string;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  plan: SubscriptionPlan;
  status: SubscriptionStatus | null;
  currentPeriodEnd: string | null;
  createdAt: string;
}

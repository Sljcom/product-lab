export interface UserProfile {
  id: string;
  email: string;
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  stripe_customer_id: string;
  stripe_subscription_id: string | null;
  plan: "free" | "pro";
  status: "active" | "cancelled" | "past_due";
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
}

export type Plan = "free" | "pro";

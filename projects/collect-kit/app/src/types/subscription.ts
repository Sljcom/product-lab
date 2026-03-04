export interface Subscription {
  id: string;
  user_id: string;
  stripe_subscription_id: string;
  status: "active" | "canceled" | "past_due";
  current_period_end: string;
  created_at: string;
}

export interface Tip {
  id: string;
  creator_id: string;
  amount: number;
  platform_fee: number | null;
  supporter_name: string | null;
  supporter_email: string | null;
  message: string | null;
  show_publicly: boolean;
  stripe_payment_intent_id: string | null;
  created_at: string;
}

export interface Subscription {
  id: string;
  creator_id: string;
  tier_id: string | null;
  supporter_email: string;
  supporter_name: string | null;
  show_publicly: boolean;
  stripe_subscription_id: string | null;
  stripe_customer_id: string | null;
  status: "active" | "paused" | "cancelled";
  current_period_end: string | null;
  created_at: string;
}

export interface EarningsSummary {
  month: string; // YYYY-MM
  tip_total: number;
  subscription_total: number;
  total: number;
}

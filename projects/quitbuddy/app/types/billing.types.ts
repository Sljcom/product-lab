export type SubscriptionTier = 'free' | 'pro';

export interface ProStatus {
  is_pro: boolean;
  pro_expires_at: string | null;
}

export interface PricingPlan {
  id: string;
  name: string;
  price_monthly: number;
  price_annual: number;
  features: string[];
  stripe_price_monthly: string;
  stripe_price_annual: string;
}

export interface UserProfile {
  id: string;
  email: string;
  display_name: string | null;
  avatar_id: number;
  selected_strategy: 'snowball' | 'avalanche' | 'custom';
  extra_payment: number;
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  plan: 'free' | 'pro_monthly' | 'pro_annual' | 'pro_lifetime';
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
}

export interface PlanFeature {
  name: string;
  price: string;
  interval: string;
  features: string[];
}

export const PLAN_FEATURES: Record<'free' | 'pro-monthly' | 'pro-lifetime', PlanFeature> = {
  free: {
    name: 'Free',
    price: '$0',
    interval: 'forever',
    features: [
      'Track up to 3 debts',
      'Snowball & avalanche comparison',
      'Progress dashboard',
      'Mountain visualization',
      'Milestone badges',
    ],
  },
  'pro-monthly': {
    name: 'Pro Monthly',
    price: '$2.99',
    interval: '/month',
    features: [
      'Unlimited debts',
      'What-if scenarios',
      'Custom priority ordering',
      'Amortization tables',
      'Export payment schedules',
      'Priority support',
    ],
  },
  'pro-lifetime': {
    name: 'Pro Lifetime',
    price: '$29.99',
    interval: 'one-time',
    features: [
      'Everything in Pro Monthly',
      'Pay once, use forever',
      'All future features',
      'No recurring charges',
    ],
  },
};

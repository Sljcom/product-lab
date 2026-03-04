import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? 'sk_test_placeholder', {
  apiVersion: '2025-02-24.acacia',
  typescript: true,
});

export const STRIPE_PRICES = {
  RENTER_PRO_MONTHLY: process.env.STRIPE_RENTER_PRO_MONTHLY_PRICE_ID ?? '',
  LANDLORD_PRO_MONTHLY: process.env.STRIPE_LANDLORD_PRO_MONTHLY_PRICE_ID ?? '',
} as const;

export const DEMO_STRIPE_CARDS = {
  success: '4242 4242 4242 4242',
  decline: '4000 0000 0000 0002',
  requiresAuth: '4000 0025 0000 3155',
};

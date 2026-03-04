export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const TIER_LIMITS = {
  free: {
    feeds: 50,
    bookmarks: 500,
    collections: 3,
  },
  plus: {
    feeds: Infinity,
    bookmarks: Infinity,
    collections: Infinity,
  },
  pro: {
    feeds: Infinity,
    bookmarks: Infinity,
    collections: Infinity,
  },
} as const;

export const PLANS = {
  plus: {
    name: "Plus",
    price: 3,
    yearlyPrice: 30,
    stripePriceId: process.env.STRIPE_PLUS_PRICE_ID ?? "",
  },
  pro: {
    name: "Pro",
    price: 5,
    yearlyPrice: 48,
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID ?? "",
  },
} as const;

export const CRON_SECRET = process.env.CRON_SECRET ?? "";
export const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

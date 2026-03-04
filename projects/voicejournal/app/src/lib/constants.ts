export const FREE_ENTRIES_PER_WEEK = 3;
export const MAX_RECORDING_SECONDS = 300; // 5 minutes
export const PREMIUM_PRICE_MONTHLY = 3.99;
export const PREMIUM_PRICE_YEARLY = 29.99;

export const ROUTES = {
  landing: "/",
  signUp: "/signup",
  signIn: "/signin",
  authCallback: "/auth/callback",
  onboarding: "/onboarding",
  record: "/record",
  journal: "/journal",
  entry: "/journal/:id",
  dashboard: "/dashboard",
  settings: "/settings",
  upgrade: "/upgrade",
  privacy: "/privacy",
  terms: "/terms",
} as const;

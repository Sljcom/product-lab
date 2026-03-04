import Stripe from "stripe";

let stripeInstance: Stripe | null = null;

export function getStripe(): Stripe {
  if (!stripeInstance) {
    stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2026-01-28.clover",
    });
  }
  return stripeInstance;
}

// Named export for convenience
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "sk_test_placeholder", {
  apiVersion: "2026-01-28.clover",
});

export function getFeeAmount(amount: number, plan: "free" | "pro"): number {
  // Free plan: 5% platform fee. Pro plan: 0%
  if (plan === "pro") return 0;
  return Math.round(amount * 0.05);
}

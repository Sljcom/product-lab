import { getStripeClient } from "./client";

type PriceType = "monthly" | "annual" | "lifetime";

const PRICE_IDS: Record<PriceType, string> = {
  monthly: process.env.STRIPE_PRO_MONTHLY_PRICE_ID ?? "",
  annual: process.env.STRIPE_PRO_ANNUAL_PRICE_ID ?? "",
  lifetime: process.env.STRIPE_PRO_LIFETIME_PRICE_ID ?? "",
};

export async function createCheckoutSession(
  customerId: string | null,
  email: string,
  priceType: PriceType,
  userId: string
) {
  const stripe = getStripeClient();
  const priceId = PRICE_IDS[priceType];
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const isLifetime = priceType === "lifetime";

  const session = await stripe.checkout.sessions.create({
    mode: isLifetime ? "payment" : "subscription",
    customer: customerId ?? undefined,
    customer_email: customerId ? undefined : email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/dashboard/settings?success=true`,
    cancel_url: `${appUrl}/pricing?canceled=true`,
    metadata: { userId, priceType },
    allow_promotion_codes: true,
  });

  return session;
}

export async function createCustomerPortalSession(customerId: string) {
  const stripe = getStripeClient();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${appUrl}/dashboard/settings`,
  });

  return session;
}

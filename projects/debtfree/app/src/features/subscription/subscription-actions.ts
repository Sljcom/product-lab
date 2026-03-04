"use server";

import { createClient } from "@/lib/supabase/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-01-28.clover",
});

const PRICE_MAP: Record<string, string | undefined> = {
  monthly: process.env.STRIPE_PRICE_MONTHLY,
  annual: process.env.STRIPE_PRICE_ANNUAL,
  lifetime: process.env.STRIPE_PRICE_LIFETIME,
};

export async function createCheckoutSession(plan: "monthly" | "annual" | "lifetime") {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const priceId = PRICE_MAP[plan];
  if (!priceId) return { error: "Invalid plan" };

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const isLifetime = plan === "lifetime";

  const session = await stripe.checkout.sessions.create({
    customer_email: user.email,
    mode: isLifetime ? "payment" : "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${appUrl}/dashboard?upgraded=true`,
    cancel_url: `${appUrl}/pricing`,
    metadata: {
      user_id: user.id,
      plan,
    },
  });

  return { url: session.url };
}

export async function getSubscription() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { subscription: null, error: "Not authenticated" };

  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (error && error.code !== "PGRST116") {
    return { subscription: null, error: error.message };
  }

  return { subscription: data, error: null };
}

import type Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import type { SubscriptionTier } from "@/types/database";

export async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const userId = session.metadata?.userId;
  const priceType = session.metadata?.priceType as string | undefined;
  const customerId = session.customer as string;

  if (!userId || !priceType) return;

  const supabase = createAdminClient();

  let subscription: SubscriptionTier = "free";
  if (priceType === "monthly") subscription = "pro_monthly";
  else if (priceType === "annual") subscription = "pro_annual";
  else if (priceType === "lifetime") subscription = "pro_lifetime";

  await supabase
    .from("profiles")
    .update({
      subscription,
      stripe_customer_id: customerId,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);
}

export async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;
  const supabase = createAdminClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (!profile) return;

  let tier: SubscriptionTier = "free";
  if (subscription.status === "active" || subscription.status === "trialing") {
    const interval = subscription.items.data[0]?.plan.interval;
    tier = interval === "year" ? "pro_annual" : "pro_monthly";
  }

  await supabase
    .from("profiles")
    .update({
      subscription: tier,
      updated_at: new Date().toISOString(),
    })
    .eq("id", profile.id);
}

export async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;
  const supabase = createAdminClient();

  await supabase
    .from("profiles")
    .update({
      subscription: "free" as SubscriptionTier,
      updated_at: new Date().toISOString(),
    })
    .eq("stripe_customer_id", customerId);
}

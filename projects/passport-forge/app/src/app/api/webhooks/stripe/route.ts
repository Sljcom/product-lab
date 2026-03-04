import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";

function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY not set");
  return new Stripe(key);
}

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET ?? "";
  const stripe = getStripe();
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const supabase = createAdminClient();

  switch (event.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated": {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId =
        typeof subscription.customer === "string"
          ? subscription.customer
          : subscription.customer.id;

      const priceId = subscription.items.data[0]?.price.id ?? "";
      const plan = getPlanFromPriceId(priceId);

      // Get period timestamps from the subscription
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const subAny = subscription as unknown as Record<string, number | undefined>;
      const periodStart = subAny["current_period_start"];
      const periodEnd = subAny["current_period_end"];

      // Upsert subscription record
      await supabase.from("subscriptions").upsert(
        {
          stripe_subscription_id: subscription.id,
          stripe_price_id: priceId,
          plan,
          status: mapSubscriptionStatus(subscription.status),
          current_period_start: periodStart
            ? new Date(periodStart * 1000).toISOString()
            : new Date().toISOString(),
          current_period_end: periodEnd
            ? new Date(periodEnd * 1000).toISOString()
            : new Date().toISOString(),
          cancel_at_period_end: subscription.cancel_at_period_end,
          profile_id: "", // Will be matched via stripe_customer_id below
        },
        { onConflict: "stripe_subscription_id" },
      );

      // Update the profile's plan
      await supabase
        .from("profiles")
        .update({ plan, stripe_subscription_id: subscription.id })
        .eq("stripe_customer_id", customerId);

      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const customerId =
        typeof subscription.customer === "string"
          ? subscription.customer
          : subscription.customer.id;

      // Downgrade to free
      await supabase
        .from("profiles")
        .update({ plan: "free", stripe_subscription_id: null })
        .eq("stripe_customer_id", customerId);

      await supabase
        .from("subscriptions")
        .update({ status: "canceled" })
        .eq("stripe_subscription_id", subscription.id);

      break;
    }

    default:
      // Unhandled event type — just acknowledge
      break;
  }

  return NextResponse.json({ received: true });
}

function getPlanFromPriceId(priceId: string): "pro" | "studio" {
  if (priceId === process.env.STRIPE_STUDIO_PRICE_ID) return "studio";
  return "pro";
}

function mapSubscriptionStatus(
  status: Stripe.Subscription.Status,
): "active" | "past_due" | "canceled" | "trialing" {
  switch (status) {
    case "active":
      return "active";
    case "past_due":
      return "past_due";
    case "canceled":
    case "unpaid":
    case "incomplete_expired":
      return "canceled";
    case "trialing":
      return "trialing";
    default:
      return "active";
  }
}

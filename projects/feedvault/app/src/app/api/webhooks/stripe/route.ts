import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe/client";
import { createAdminClient } from "@/lib/supabase/admin";

const PLUS_PRICE_IDS = (process.env.STRIPE_PRICE_ID_PLUS ?? "").split(",").filter(Boolean);
const PRO_PRICE_IDS = (process.env.STRIPE_PRICE_ID_PRO ?? "").split(",").filter(Boolean);

function getTierFromPriceId(priceId: string): "plus" | "pro" | null {
  if (PLUS_PRICE_IDS.includes(priceId)) return "plus";
  if (PRO_PRICE_IDS.includes(priceId)) return "pro";
  return null;
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
  }

  const admin = createAdminClient();

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const customerId = session.customer as string;
      const subscriptionId = session.subscription as string;
      const userId = session.metadata?.["user_id"];

      if (!userId) break;

      // Get price from subscription
      const subscription = await stripe.subscriptions.retrieve(subscriptionId);
      const priceId = subscription.items.data[0]?.price.id ?? "";
      const tier = getTierFromPriceId(priceId) ?? "plus";

      await admin
        .from("profiles")
        .update({
          stripe_customer_id: customerId,
          stripe_subscription_id: subscriptionId,
          subscription_tier: tier,
        })
        .eq("id", userId);
      break;
    }

    case "customer.subscription.updated": {
      const subscription = event.data.object as Stripe.Subscription;
      const priceId = subscription.items.data[0]?.price.id ?? "";
      const tier = getTierFromPriceId(priceId) ?? "plus";

      await admin
        .from("profiles")
        .update({ subscription_tier: tier })
        .eq("stripe_subscription_id", subscription.id);
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      await admin
        .from("profiles")
        .update({ subscription_tier: "free", stripe_subscription_id: null })
        .eq("stripe_subscription_id", subscription.id);
      break;
    }
  }

  return NextResponse.json({ received: true });
}

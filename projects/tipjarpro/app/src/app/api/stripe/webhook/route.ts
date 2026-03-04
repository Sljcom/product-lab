import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import type Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Missing stripe-signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
  }

  const supabase = createServiceClient();

  try {
    switch (event.type) {
      case "payment_intent.succeeded": {
        const pi = event.data.object as Stripe.PaymentIntent;
        const metadata = pi.metadata as {
          creator_id?: string;
          supporter_name?: string;
          supporter_email?: string;
          message?: string;
          tip_id?: string;
        };

        if (metadata.tip_id && metadata.creator_id) {
          await supabase
            .from("tips")
            .update({
              stripe_payment_intent_id: pi.id,
            })
            .eq("id", metadata.tip_id);
        }
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        const metadata = sub.metadata as {
          creator_id?: string;
          tier_id?: string;
          supporter_email?: string;
          supporter_name?: string;
          subscription_db_id?: string;
        };

        if (metadata.subscription_db_id) {
          await supabase
            .from("subscriptions")
            .update({
              status: sub.status === "active" ? "active" : sub.status === "canceled" ? "cancelled" : "paused",
              current_period_end: new Date(((sub as unknown) as { current_period_end: number }).current_period_end * 1000).toISOString(),
              stripe_subscription_id: sub.id,
              stripe_customer_id: sub.customer as string,
            })
            .eq("id", metadata.subscription_db_id);
        }
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;

        await supabase
          .from("subscriptions")
          .update({ status: "cancelled" })
          .eq("stripe_subscription_id", sub.id);
        break;
      }

      case "account.updated": {
        const account = event.data.object as Stripe.Account;
        // Update creator's Stripe account status if needed
        if (account.charges_enabled) {
          await supabase
            .from("creators")
            .update({ stripe_account_id: account.id })
            .eq("stripe_account_id", account.id);
        }
        break;
      }
    }
  } catch (err) {
    console.error("Webhook handler error:", err);
    // Don't return 500 — Stripe will retry. Log and return 200.
  }

  return NextResponse.json({ received: true });
}

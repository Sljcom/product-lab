/**
 * Vercel Edge Function: Stripe Webhook Handler
 *
 * POST /api/stripe-webhook
 * Handles subscription events from Stripe
 */

import { createClient } from "@supabase/supabase-js";

export const config = {
  runtime: "edge",
};

interface StripeEvent {
  type: string;
  data: {
    object: {
      id: string;
      customer: string;
      status: string;
      current_period_end: number;
      items?: {
        data: Array<{
          price: {
            lookup_key: string;
          };
        }>;
      };
    };
  };
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  // TODO: Verify Stripe signature in production
  // const sig = request.headers.get("stripe-signature");
  // const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  const supabaseUrl = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    return new Response(JSON.stringify({ error: "Server configuration error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  let event: StripeEvent;
  try {
    event = (await request.json()) as StripeEvent;
  } catch {
    return new Response(JSON.stringify({ error: "Invalid request body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const subscription = event.data.object;

  switch (event.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated": {
      // Find user by stripe customer ID
      const { data: profile } = await supabase
        .from("profiles")
        .select("id")
        .eq("stripe_customer_id", subscription.customer)
        .single();

      if (!profile) {
        console.error("No profile found for customer:", subscription.customer);
        break;
      }

      // Determine plan from price lookup key
      const lookupKey =
        subscription.items?.data[0]?.price.lookup_key ?? "pro";
      const plan = lookupKey.includes("team") ? "team" : "pro";
      const tier = subscription.status === "active" ? plan : "free";

      // Upsert subscription record
      await supabase.from("subscriptions").upsert(
        {
          user_id: profile.id,
          stripe_subscription_id: subscription.id,
          plan,
          status: subscription.status,
          current_period_end: new Date(
            subscription.current_period_end * 1000
          ).toISOString(),
        },
        { onConflict: "stripe_subscription_id" }
      );

      // Update profile tier
      await supabase
        .from("profiles")
        .update({
          subscription_tier: tier,
          subscription_expires_at: new Date(
            subscription.current_period_end * 1000
          ).toISOString(),
        })
        .eq("id", profile.id);

      break;
    }

    case "customer.subscription.deleted": {
      const { data: profile } = await supabase
        .from("profiles")
        .select("id")
        .eq("stripe_customer_id", subscription.customer)
        .single();

      if (!profile) break;

      // Downgrade to free
      await supabase
        .from("profiles")
        .update({
          subscription_tier: "free",
          subscription_expires_at: null,
        })
        .eq("id", profile.id);

      // Update subscription record
      await supabase
        .from("subscriptions")
        .update({ status: "canceled" })
        .eq("stripe_subscription_id", subscription.id);

      break;
    }

    default:
      // Unhandled event type
      break;
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// Supabase Edge Function: stripe-webhook
// Handles Stripe subscription events (checkout.session.completed, customer.subscription.updated/deleted)

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const STRIPE_WEBHOOK_SECRET = Deno.env.get("STRIPE_WEBHOOK_SECRET");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

// Stripe event types we handle
interface StripeEvent {
  type: string;
  data: {
    object: {
      id: string;
      customer: string;
      subscription?: string;
      metadata?: Record<string, string>;
      status?: string;
    };
  };
}

serve(async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const body = await req.text();

    // In production, verify webhook signature using Stripe SDK
    // For MVP, we parse the event directly
    // TODO: Add proper Stripe signature verification
    const signature = req.headers.get("stripe-signature");
    if (!signature && STRIPE_WEBHOOK_SECRET) {
      console.warn("Missing Stripe signature");
    }

    const event = JSON.parse(body) as StripeEvent;
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const userId = session.metadata?.["user_id"];
        const customerId = session.customer;

        if (userId) {
          await supabase
            .from("profiles")
            .update({
              subscription_tier: "premium",
              stripe_customer_id: customerId,
            })
            .eq("id", userId);

          console.log(`User ${userId} upgraded to premium`);
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object;
        const customerId = subscription.customer;
        const status = subscription.status;

        // If subscription is no longer active, downgrade to free
        if (status !== "active" && status !== "trialing") {
          await supabase
            .from("profiles")
            .update({ subscription_tier: "free" })
            .eq("stripe_customer_id", customerId);

          console.log(`Customer ${customerId} downgraded to free (status: ${status})`);
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        const customerId = subscription.customer;

        await supabase
          .from("profiles")
          .update({ subscription_tier: "free" })
          .eq("stripe_customer_id", customerId);

        console.log(`Customer ${customerId} subscription deleted, downgraded to free`);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Webhook error:", error);
    return new Response(
      JSON.stringify({ error: "Webhook processing failed" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
});

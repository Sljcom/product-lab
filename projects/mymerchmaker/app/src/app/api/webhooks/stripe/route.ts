import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServerClient } from "@/lib/supabase/server";
import type Stripe from "stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = createServerClient();

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;

      const shipping = session.collected_information?.shipping_details;
      const address = shipping?.address;

      await supabase.from("orders").insert({
        stripe_session: session.id,
        status: "paid",
        shipping_name: shipping?.name ?? "Unknown",
        shipping_address: {
          line1: address?.line1 ?? "",
          line2: address?.line2 ?? "",
          city: address?.city ?? "",
          state: address?.state ?? "",
          zip: address?.postal_code ?? "",
          country: address?.country ?? "",
        },
        subtotal: session.amount_subtotal ?? 0,
        shipping_cost: session.total_details?.amount_shipping ?? 0,
        total: session.amount_total ?? 0,
      });

      break;
    }

    default:
      break;
  }

  return NextResponse.json({ received: true });
}

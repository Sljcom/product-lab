import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import type Stripe from "stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "No signature" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = await createClient();

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const customerId = session.customer as string;
    // Upgrade to Pro
    await supabase.from("sitters").update({ plan: "pro", stripe_customer_id: customerId }).eq("stripe_customer_id", customerId);
  }

  if (event.type === "customer.subscription.deleted") {
    const subscription = event.data.object as Stripe.Subscription;
    const customerId = subscription.customer as string;
    await supabase.from("sitters").update({ plan: "free" }).eq("stripe_customer_id", customerId);
  }

  if (event.type === "payment_intent.succeeded") {
    const pi = event.data.object as Stripe.PaymentIntent;
    // Mark invoice as paid
    if (pi.metadata?.invoice_id) {
      await supabase.from("invoices").update({
        status: "paid",
        paid_at: new Date().toISOString(),
        stripe_payment_intent_id: pi.id,
      }).eq("id", pi.metadata.invoice_id);
    }
  }

  return NextResponse.json({ received: true });
}

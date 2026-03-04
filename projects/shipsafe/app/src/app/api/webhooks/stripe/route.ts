import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // Stripe webhook handler - will be implemented with Stripe SDK
  // For MVP: webhook endpoint is registered but uses DEMO_MODE
  const isDemoMode = process.env.DEMO_MODE === "true";

  if (isDemoMode) {
    return NextResponse.json({ received: true, demo: true });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  // TODO: Implement Stripe webhook verification and handling
  // const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  // Handle: checkout.session.completed, customer.subscription.updated, etc.

  return NextResponse.json({ received: true });
}

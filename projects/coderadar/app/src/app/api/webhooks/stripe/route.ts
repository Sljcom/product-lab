import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 },
    );
  }

  // In production:
  // 1. Verify the Stripe webhook signature
  // 2. Parse the event
  // 3. Handle subscription events (created, updated, deleted)
  // 4. Update user plan in Supabase

  try {
    // const event = stripe.webhooks.constructEvent(
    //   body,
    //   signature,
    //   process.env.STRIPE_WEBHOOK_SECRET!,
    // );

    // switch (event.type) {
    //   case "customer.subscription.created":
    //   case "customer.subscription.updated":
    //     // Update user plan
    //     break;
    //   case "customer.subscription.deleted":
    //     // Downgrade to free
    //     break;
    // }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 400 },
    );
  }
}

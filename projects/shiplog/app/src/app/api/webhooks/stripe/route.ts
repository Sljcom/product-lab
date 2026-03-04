import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// POST /api/webhooks/stripe — Stripe webhook handler
// Manages subscription lifecycle events
// Production: verify signature with STRIPE_WEBHOOK_SECRET

export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing Stripe signature" },
      { status: 400 }
    );
  }

  try {
    const body = await request.text();

    // TODO: Verify with Stripe SDK
    // const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    const event = JSON.parse(body) as {
      type: string;
      data: { object: Record<string, unknown> };
    };

    switch (event.type) {
      case "checkout.session.completed": {
        const customerId = event.data.object.customer as string;
        console.log(`[stripe] Checkout completed: ${customerId}`);
        // TODO: Update user.plan in Supabase based on price ID
        break;
      }
      case "customer.subscription.updated": {
        const customerId = event.data.object.customer as string;
        console.log(`[stripe] Subscription updated: ${customerId}`);
        // TODO: Sync plan changes
        break;
      }
      case "customer.subscription.deleted": {
        const customerId = event.data.object.customer as string;
        console.log(`[stripe] Subscription deleted: ${customerId}`);
        // TODO: Downgrade to free plan
        break;
      }
      case "invoice.payment_failed": {
        const customerId = event.data.object.customer as string;
        console.log(`[stripe] Payment failed: ${customerId}`);
        // TODO: Send notification email via Resend
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

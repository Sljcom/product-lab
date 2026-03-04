import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import { z } from "zod";

const cancelSchema = z.object({
  token: z.string().min(1),
});

// Supporters can cancel their subscription via a token (no account required)
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = cancelSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid token" }, { status: 400 });
  }

  const supabase = createServiceClient();

  // Token is base64-encoded email — simple token for supporter self-service
  let email: string;
  try {
    email = Buffer.from(parsed.data.token, "base64").toString("utf-8");
    if (!email.includes("@")) throw new Error("invalid");
  } catch {
    return NextResponse.json({ error: "Invalid token" }, { status: 400 });
  }

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("id, stripe_subscription_id, status, supporter_email")
    .eq("id", id)
    .eq("supporter_email", email)
    .single();

  if (!subscription) {
    return NextResponse.json({ error: "Subscription not found" }, { status: 404 });
  }

  if (subscription.status === "cancelled") {
    return NextResponse.json({ error: "Already cancelled" }, { status: 400 });
  }

  // Cancel in Stripe if we have a Stripe subscription ID
  if (subscription.stripe_subscription_id) {
    await stripe.subscriptions.cancel(subscription.stripe_subscription_id);
  }

  // Update DB status
  await supabase
    .from("subscriptions")
    .update({ status: "cancelled" })
    .eq("id", id);

  return NextResponse.json({ success: true });
}

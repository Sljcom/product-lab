import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const subscriptionSchema = z.object({
  creatorId: z.string().uuid(),
  tierId: z.string().uuid(),
  email: z.string().email(),
  name: z.string().max(100).nullable().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = subscriptionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request" },
        { status: 400 }
      );
    }

    const { creatorId, tierId, email, name } = parsed.data;

    const supabase = await createClient();

    // Verify tier exists for this creator
    const { data: tier } = await supabase
      .from("tiers")
      .select("id, stripe_price_id, name")
      .eq("id", tierId)
      .eq("creator_id", creatorId)
      .eq("is_active", true)
      .single();

    if (!tier) {
      return NextResponse.json({ error: "Tier not found" }, { status: 404 });
    }

    // In production, create Stripe subscription here and get stripe_subscription_id
    // For MVP, we record the subscription directly
    const { error } = await supabase.from("subscriptions").insert({
      creator_id: creatorId,
      tier_id: tierId,
      supporter_email: email,
      supporter_name: name ?? null,
      show_publicly: true,
      status: "active",
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

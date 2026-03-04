import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const tipSchema = z.object({
  creatorId: z.string().uuid(),
  amount: z.number().min(1).max(10000),
  name: z.string().max(100).nullable().optional(),
  email: z.string().email().nullable().optional(),
  message: z.string().max(500).nullable().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = tipSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request" },
        { status: 400 }
      );
    }

    const { creatorId, amount, name, email, message } = parsed.data;

    const supabase = await createClient();

    // Get creator to check plan and Stripe account
    const { data: creator } = await supabase
      .from("creators")
      .select("stripe_account_id, plan")
      .eq("id", creatorId)
      .single();

    if (!creator?.stripe_account_id) {
      return NextResponse.json(
        { error: "Creator has not set up payments" },
        { status: 400 }
      );
    }

    const platformFee = creator.plan === "free"
      ? Math.round(amount * 0.05 * 100) / 100
      : 0;

    // Record tip (in production, create Stripe PaymentIntent first)
    const { error } = await supabase.from("tips").insert({
      creator_id: creatorId,
      amount,
      platform_fee: platformFee,
      supporter_name: name ?? null,
      supporter_email: email ?? null,
      message: message ?? null,
      show_publicly: true,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

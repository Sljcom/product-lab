import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const schema = z.object({
  return_url: z.string().url().optional(),
});

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  const returnUrl =
    parsed.success && parsed.data.return_url
      ? parsed.data.return_url
      : `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/settings/subscription`;

  const { data: creator } = await supabase
    .from("creators")
    .select("stripe_customer_id")
    .eq("id", user.id)
    .single();

  if (!creator?.stripe_customer_id) {
    return NextResponse.json(
      { error: "No Stripe customer found" },
      { status: 400 }
    );
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: creator.stripe_customer_id,
    return_url: returnUrl,
  });

  return NextResponse.json({ url: session.url });
}

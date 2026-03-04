import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";

export async function POST() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: sitter } = await supabase.from("sitters").select("stripe_customer_id").eq("id", user.id).single();
  if (!sitter?.stripe_customer_id) {
    return NextResponse.json({ error: "No Stripe customer found" }, { status: 404 });
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: sitter.stripe_customer_id,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings/subscription`,
  });

  return NextResponse.redirect(session.url);
}

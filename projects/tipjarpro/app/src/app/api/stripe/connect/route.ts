import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.redirect("/login");

    const { data: creator } = await supabase
      .from("creators")
      .select("stripe_account_id")
      .eq("id", user.id)
      .single();

    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

    if (!creator?.stripe_account_id) {
      // In production: create Stripe Connect Express account and return onboarding URL
      // const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
      // const account = await stripe.accounts.create({ type: "express" });
      // const link = await stripe.accountLinks.create({ account: account.id, ... });
      // return NextResponse.redirect(link.url);
      return NextResponse.redirect(`${appUrl}/dashboard/settings/payments?status=setup_required`);
    }

    // Creator already connected — redirect to Stripe dashboard
    // In production: create a Stripe Express dashboard login link
    return NextResponse.redirect(`${appUrl}/dashboard/settings/payments?status=connected`);
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

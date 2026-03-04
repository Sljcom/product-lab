import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  if (!slug || slug.length > 60) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
  }

  const supabase = await createClient();

  const { data: creator, error } = await supabase
    .from("creators")
    .select("id, display_name, slug, bio, category, profile_photo_url, social_links, page_theme, monthly_goal, goal_label, show_supporter_count, show_recent_supporters, plan")
    .eq("slug", slug)
    .single();

  if (error || !creator) {
    return NextResponse.json({ error: "Creator not found" }, { status: 404 });
  }

  // Fetch active tiers
  const { data: tiers } = await supabase
    .from("tiers")
    .select("id, name, description, price, benefits, display_order")
    .eq("creator_id", creator.id)
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  // Fetch subscriber count for goal calculation
  const { count: subscriberCount } = await supabase
    .from("subscriptions")
    .select("*", { count: "exact", head: true })
    .eq("creator_id", creator.id)
    .eq("status", "active");

  // Current month earnings for goal bar
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  const [tipsResult, subsResult] = await Promise.all([
    supabase
      .from("tips")
      .select("amount")
      .eq("creator_id", creator.id)
      .gte("created_at", monthStart),
    supabase
      .from("subscriptions")
      .select("tiers(price)")
      .eq("creator_id", creator.id)
      .eq("status", "active"),
  ]);

  const tipTotal = tipsResult.data?.reduce((s, t) => s + t.amount, 0) ?? 0;
  const subTotal =
    subsResult.data?.reduce((s, sub) => {
      const tier = (sub.tiers as unknown) as { price: number } | null;
      return s + (tier?.price ?? 0);
    }, 0) ?? 0;
  const monthlyEarnings = tipTotal + subTotal;

  // Recent supporters (names only, opt-in)
  const { data: recentSupporters } = await supabase
    .from("subscriptions")
    .select("supporter_name")
    .eq("creator_id", creator.id)
    .eq("status", "active")
    .eq("show_publicly", true)
    .not("supporter_name", "is", null)
    .order("created_at", { ascending: false })
    .limit(5);

  // Public posts
  const { data: posts } = await supabase
    .from("posts")
    .select("id, title, visibility, tier_id, published_at, body")
    .eq("creator_id", creator.id)
    .not("published_at", "is", null)
    .order("published_at", { ascending: false })
    .limit(10);

  return NextResponse.json({
    creator,
    tiers: tiers ?? [],
    subscriberCount: subscriberCount ?? 0,
    monthlyEarnings,
    recentSupporters: recentSupporters?.map((s) => s.supporter_name) ?? [],
    posts: posts ?? [],
  });
}

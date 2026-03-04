import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const [
      { data: creator },
      { data: tiers },
      { data: posts },
      { data: tips },
      { data: subscriptions },
    ] = await Promise.all([
      supabase.from("creators").select("*").eq("id", user.id).single(),
      supabase.from("tiers").select("*").eq("creator_id", user.id),
      supabase.from("posts").select("id, title, body, visibility, published_at, created_at").eq("creator_id", user.id),
      supabase.from("tips").select("amount, platform_fee, supporter_name, supporter_email, message, created_at").eq("creator_id", user.id),
      supabase.from("subscriptions").select("tier_id, supporter_email, supporter_name, status, created_at").eq("creator_id", user.id),
    ]);

    const exportData = {
      exportedAt: new Date().toISOString(),
      account: {
        email: user.email,
        createdAt: creator?.created_at,
      },
      profile: creator
        ? {
            displayName: creator.display_name,
            slug: creator.slug,
            bio: creator.bio,
            category: creator.category,
            pageTheme: creator.page_theme,
            monthlyGoal: creator.monthly_goal,
            goalLabel: creator.goal_label,
            plan: creator.plan,
          }
        : null,
      tiers: tiers ?? [],
      posts: posts ?? [],
      tips: tips ?? [],
      subscriptions: subscriptions ?? [],
    };

    return new NextResponse(JSON.stringify(exportData, null, 2), {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="tipjarpro-export-${new Date().toISOString().slice(0, 10)}.json"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { addFeedSchema } from "@/schemas/feed";
import { discoverFeedUrl } from "@/lib/rss/discover";
import { parseFeed } from "@/lib/rss/parser";
import { TIER_LIMITS } from "@/lib/constants";

function isPrivateIp(url: string): boolean {
  try {
    const { hostname } = new URL(url);
    return /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|127\.|0\.|localhost|::1)/.test(hostname);
  } catch {
    return true;
  }
}

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: feeds, error } = await supabase
    .from("feeds")
    .select("*")
    .eq("user_id", user.id)
    .order("title");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data: feeds });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body: unknown = await request.json();
  const parsed = addFeedSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }

  const { url, folder } = parsed.data;
  if (isPrivateIp(url)) {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  // Check free tier limit
  const { data: profile } = await supabase
    .from("profiles")
    .select("subscription_tier, feed_count")
    .eq("id", user.id)
    .single();

  const tier = (profile?.subscription_tier ?? "free") as keyof typeof TIER_LIMITS;
  const limit = TIER_LIMITS[tier].feeds;
  if (limit !== Infinity && (profile?.feed_count ?? 0) >= limit) {
    return NextResponse.json(
      { error: `Feed limit reached for ${tier} plan. Upgrade to add more feeds.` },
      { status: 403 }
    );
  }

  // Discover feed URL
  let feedUrl: string;
  try {
    feedUrl = await discoverFeedUrl(url);
  } catch {
    return NextResponse.json({ error: "Could not find a feed at this URL." }, { status: 400 });
  }

  // Parse feed to get title + description
  let feedTitle = url;
  let feedDescription: string | null = null;
  try {
    const parsed = await parseFeed(feedUrl);
    feedTitle = parsed.title ?? url;
    feedDescription = parsed.description ?? null;
  } catch {
    // Use URL as title if parsing fails
  }

  const { data: feed, error } = await supabase
    .from("feeds")
    .insert({
      user_id: user.id,
      title: feedTitle,
      url: url,
      feed_url: feedUrl,
      description: feedDescription,
      folder: folder ?? null,
    })
    .select()
    .single();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ error: "You already follow this feed." }, { status: 409 });
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Increment feed_count
  await supabase.rpc("increment_feed_count", { user_id: user.id }).maybeSingle();

  return NextResponse.json({ data: feed }, { status: 201 });
}

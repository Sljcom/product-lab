import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";
import PublicCreatorPageClient from "./PublicCreatorPageClient";

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: creator } = await supabase
    .from("creators")
    .select("display_name, bio, profile_photo_url")
    .eq("slug", slug)
    .single();

  if (!creator) return { title: "Creator not found" };

  return {
    title: `Support ${creator.display_name} — TipJar Pro`,
    description: creator.bio ?? `Support ${creator.display_name} on TipJar Pro`,
    openGraph: {
      title: `Support ${creator.display_name}`,
      description: creator.bio ?? undefined,
      images: creator.profile_photo_url ? [creator.profile_photo_url] : [],
    },
  };
}

export default async function CreatorPage({ params }: Params) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: creator } = await supabase
    .from("creators")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!creator) notFound();

  // Fetch tiers, posts, and stats
  const [tiersResult, postsResult, subscriberResult] = await Promise.all([
    supabase
      .from("tiers")
      .select("*")
      .eq("creator_id", creator.id)
      .eq("is_active", true)
      .order("display_order"),
    supabase
      .from("posts")
      .select("id, title, body, visibility, tier_id, published_at")
      .eq("creator_id", creator.id)
      .not("published_at", "is", null)
      .order("published_at", { ascending: false })
      .limit(10),
    supabase
      .from("subscriptions")
      .select("id, supporter_name, show_publicly", { count: "exact" })
      .eq("creator_id", creator.id)
      .eq("status", "active"),
  ]);

  const tiers = tiersResult.data ?? [];
  const rawPosts = postsResult.data ?? [];
  const subscribers = subscriberResult.data ?? [];
  const subscriberCount = subscriberResult.count ?? 0;

  // Prepare posts with locked state (body preview for locked)
  const posts = rawPosts.map((p) => ({
    ...p,
    isLocked: p.visibility !== "public",
    bodyPreview:
      p.visibility !== "public"
        ? p.body.replace(/<[^>]+>/g, "").slice(0, 150) + "..."
        : p.body,
  }));

  // Recent supporters (public, show name)
  const recentSupporters = subscribers
    .filter((s) => s.show_publicly && s.supporter_name)
    .slice(0, 5)
    .map((s) => {
      const name = s.supporter_name ?? "";
      return name.length > 1
        ? `${name[0]}${name.slice(1, 2).toUpperCase()}.`
        : name;
    });

  return (
    <PublicCreatorPageClient
      creator={{
        id: creator.id,
        displayName: creator.display_name,
        slug: creator.slug,
        bio: creator.bio,
        category: creator.category,
        profilePhotoUrl: creator.profile_photo_url,
        socialLinks: (creator.social_links as Array<{ platform: string; url: string }>) ?? [],
        pageTheme: creator.page_theme,
        monthlyGoal: creator.monthly_goal,
        goalLabel: creator.goal_label,
        showSupporterCount: creator.show_supporter_count,
        showRecentSupporters: creator.show_recent_supporters,
        stripeAccountId: creator.stripe_account_id,
        plan: creator.plan,
        createdAt: creator.created_at,
      }}
      tiers={tiers.map((t) => ({
        id: t.id,
        creatorId: t.creator_id,
        name: t.name,
        description: t.description,
        price: t.price,
        benefits: (t.benefits as string[]) ?? [],
        displayOrder: t.display_order,
        isActive: t.is_active,
        stripePriceId: t.stripe_price_id,
        createdAt: t.created_at,
        subscriberCount: subscribers.filter(
          (s) => s.id === t.id
        ).length,
      }))}
      posts={posts}
      subscriberCount={subscriberCount}
      recentSupporters={recentSupporters}
    />
  );
}

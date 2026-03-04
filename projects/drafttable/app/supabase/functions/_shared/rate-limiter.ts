import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const TIER_LIMITS: Record<string, number> = {
  free: 3,
  pro: 100,
  team: 500,
};

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  limit: number;
  resetsAt: string;
}

export async function checkRateLimit(
  userId: string,
  authHeader: string
): Promise<RateLimitResult> {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  const { data: profile, error } = await supabase
    .from("profiles")
    .select(
      "subscription_tier, daily_generations_used, daily_generations_reset_at"
    )
    .eq("id", userId)
    .single();

  if (error || !profile) {
    throw new Error(`Profile not found: ${error?.message ?? "no data"}`);
  }

  const tier = profile.subscription_tier ?? "free";
  const limit = TIER_LIMITS[tier] ?? 3;
  const resetAt = profile.daily_generations_reset_at
    ? new Date(profile.daily_generations_reset_at)
    : new Date();
  const now = new Date();

  // Reset counter if past midnight UTC
  const todayMidnight = new Date(now);
  todayMidnight.setUTCHours(0, 0, 0, 0);
  const tomorrowMidnight = new Date(todayMidnight);
  tomorrowMidnight.setUTCDate(tomorrowMidnight.getUTCDate() + 1);

  let used = profile.daily_generations_used ?? 0;

  if (resetAt < todayMidnight) {
    // Reset counter
    await supabase
      .from("profiles")
      .update({
        daily_generations_used: 0,
        daily_generations_reset_at: now.toISOString(),
      })
      .eq("id", userId);
    used = 0;
  }

  return {
    allowed: used < limit,
    remaining: Math.max(0, limit - used),
    limit,
    resetsAt: tomorrowMidnight.toISOString(),
  };
}

export async function incrementUsage(userId: string): Promise<void> {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  await supabase.rpc("increment_generation_count", { user_id_param: userId });
}

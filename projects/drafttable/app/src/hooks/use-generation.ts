import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/stores/auth-store";
import { useAppStore } from "@/stores/app-store";
import {
  FREE_TIER_DAILY_LIMIT,
  PRO_TIER_DAILY_LIMIT,
  TEAM_TIER_DAILY_LIMIT,
} from "@/lib/constants";
import type { SubscriptionTier, GenerationLimits } from "@/types/user";

function getDailyLimit(tier: SubscriptionTier): number {
  switch (tier) {
    case "pro":
      return PRO_TIER_DAILY_LIMIT;
    case "team":
      return TEAM_TIER_DAILY_LIMIT;
    case "free":
    default:
      return FREE_TIER_DAILY_LIMIT;
  }
}

export function useGenerationLimits() {
  const { user, profile } = useAuthStore();

  return useQuery({
    queryKey: ["generation-limits", user?.id],
    queryFn: async (): Promise<GenerationLimits> => {
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("profiles")
        .select(
          "daily_generations_used, daily_generations_reset_at, subscription_tier"
        )
        .eq("id", user.id)
        .single();

      if (error) throw error;

      const tier = (data.subscription_tier as SubscriptionTier) ?? "free";
      const max = getDailyLimit(tier);
      const used = data.daily_generations_used ?? 0;
      const resetsAt =
        data.daily_generations_reset_at ?? new Date().toISOString();

      return { used, max, resetsAt };
    },
    enabled: !!user,
    initialData: profile
      ? {
          used: profile.daily_generations_used,
          max: getDailyLimit(profile.subscription_tier),
          resetsAt:
            profile.daily_generations_reset_at ?? new Date().toISOString(),
        }
      : undefined,
  });
}

export function useCanGenerate(): boolean {
  const { data: limits } = useGenerationLimits();

  if (!limits) return false;
  return limits.used < limits.max;
}

export function useIncrementGeneration() {
  const queryClient = useQueryClient();
  const { user } = useAuthStore();
  const { incrementGenerationCount } = useAppStore();

  return useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase.rpc(
        "increment_daily_generations",
        { user_id: user.id }
      );

      if (error) throw error;
      return data as number;
    },
    onSuccess: () => {
      incrementGenerationCount();
      void queryClient.invalidateQueries({
        queryKey: ["generation-limits", user?.id],
      });
      void queryClient.invalidateQueries({
        queryKey: ["profile", user?.id],
      });
    },
  });
}

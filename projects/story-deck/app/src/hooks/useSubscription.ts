import { useAuthStore } from "@/stores/useAuthStore";
import type { SubscriptionTier } from "@/types/user";
import { FREE_STORY_LIMIT, FREE_NODE_LIMIT } from "@/types/user";

interface SubscriptionInfo {
  tier: SubscriptionTier;
  isPro: boolean;
  isFree: boolean;
  storyLimit: number;
  nodeLimit: number;
  canCreateStory: (currentCount: number) => boolean;
  canAddNode: (currentCount: number) => boolean;
}

export function useSubscription(): SubscriptionInfo {
  const { profile } = useAuthStore();
  const tier: SubscriptionTier = profile?.subscription_tier ?? "free";
  const isPro = tier === "pro";
  const isFree = !isPro;

  return {
    tier,
    isPro,
    isFree,
    storyLimit: isPro ? Infinity : FREE_STORY_LIMIT,
    nodeLimit: isPro ? Infinity : FREE_NODE_LIMIT,
    canCreateStory: (currentCount) =>
      isPro || currentCount < FREE_STORY_LIMIT,
    canAddNode: (currentCount) =>
      isPro || currentCount < FREE_NODE_LIMIT,
  };
}

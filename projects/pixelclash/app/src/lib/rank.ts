import { RANK_THRESHOLDS } from "./constants";
import type { RankTier } from "@/types/user";

export const RANK_DISPLAY: Record<RankTier, { label: string; color: string }> = {
  BRONZE_I: { label: "Bronze I", color: "#CD7F32" },
  BRONZE_II: { label: "Bronze II", color: "#CD7F32" },
  BRONZE_III: { label: "Bronze III", color: "#CD7F32" },
  SILVER_I: { label: "Silver I", color: "#C0C0C0" },
  SILVER_II: { label: "Silver II", color: "#C0C0C0" },
  SILVER_III: { label: "Silver III", color: "#C0C0C0" },
  GOLD_I: { label: "Gold I", color: "#FFD700" },
  GOLD_II: { label: "Gold II", color: "#FFD700" },
  GOLD_III: { label: "Gold III", color: "#FFD700" },
  PLATINUM_I: { label: "Platinum I", color: "#40E0D0" },
  PLATINUM_II: { label: "Platinum II", color: "#40E0D0" },
  PLATINUM_III: { label: "Platinum III", color: "#40E0D0" },
  DIAMOND_I: { label: "Diamond I", color: "#7DF9FF" },
  DIAMOND_II: { label: "Diamond II", color: "#7DF9FF" },
  DIAMOND_III: { label: "Diamond III", color: "#7DF9FF" },
  MASTER: { label: "Master", color: "#9B59B6" },
  GRANDMASTER: { label: "Grandmaster", color: "#FF2D7B" },
};

export function getRankFromRP(rp: number): RankTier {
  const tiers = Object.entries(RANK_THRESHOLDS) as [RankTier, number][];
  let current: RankTier = "BRONZE_I";
  for (const [tier, threshold] of tiers) {
    if (rp >= threshold) {
      current = tier;
    }
  }
  return current;
}

export function getRankProgress(rp: number): { current: number; next: number; percentage: number } {
  const tiers = Object.entries(RANK_THRESHOLDS) as [RankTier, number][];
  for (let i = 0; i < tiers.length - 1; i++) {
    const [, currentThreshold] = tiers[i] ?? [null, 0];
    const [, nextThreshold] = tiers[i + 1] ?? [null, Infinity];
    if (rp >= currentThreshold && rp < nextThreshold) {
      const range = nextThreshold - currentThreshold;
      const progress = rp - currentThreshold;
      return {
        current: rp,
        next: nextThreshold,
        percentage: Math.min(100, Math.round((progress / range) * 100)),
      };
    }
  }
  return { current: rp, next: rp, percentage: 100 };
}

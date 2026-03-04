import type { GrowthStage } from "@/types/garden";

interface PlantVisual {
  emoji: string;
  scale: number;
  label: string;
}

export const GROWTH_VISUALS: Record<GrowthStage, PlantVisual> = {
  seed: { emoji: "\u{1FAB4}", scale: 0.6, label: "Seed" },
  sprout: { emoji: "\u{1F33F}", scale: 0.75, label: "Sprout" },
  sapling: { emoji: "\u{1F33B}", scale: 0.85, label: "Sapling" },
  growing: { emoji: "\u{1F332}", scale: 0.95, label: "Growing" },
  blooming: { emoji: "\u{1F338}", scale: 1, label: "Blooming" },
};

export const STAGE_COLORS: Record<GrowthStage, string> = {
  seed: "#a3a3a3",
  sprout: "#86efac",
  sapling: "#4ade80",
  growing: "#22c55e",
  blooming: "#16a34a",
};

export function getPlantPosition(index: number, total: number): { x: number; y: number } {
  const cols = Math.min(total, 3);
  const row = Math.floor(index / cols);
  const col = index % cols;
  const offsetX = total <= 3 ? (3 - total) * 50 : 0;
  return {
    x: col * 100 + 50 + offsetX,
    y: row * 110 + 60,
  };
}

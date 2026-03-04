import type { ItemType } from "@/types/game";
import { CROPS } from "@/lib/crops";
import { RECIPES } from "@/lib/recipes";

// Market prices fluctuate based on the day seed (+/- 30%)
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function todaySeed(): number {
  const d = new Date().toISOString().split("T")[0] ?? "2026-01-01";
  return d.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

export interface MarketPrice {
  item: ItemType;
  name: string;
  baseValue: number;
  currentValue: number;
  trend: "up" | "down" | "stable";
}

export function getMarketPrices(): MarketPrice[] {
  const rand = seededRandom(todaySeed());
  const prices: MarketPrice[] = [];

  // Crops
  for (const [key, crop] of Object.entries(CROPS)) {
    const factor = 0.7 + rand() * 0.6; // 0.7 to 1.3
    const currentValue = Math.round(crop.harvestValue * factor);
    prices.push({
      item: key as ItemType,
      name: crop.name,
      baseValue: crop.harvestValue,
      currentValue,
      trend: factor > 1.1 ? "up" : factor < 0.9 ? "down" : "stable",
    });
  }

  // Goods
  for (const [key, recipe] of Object.entries(RECIPES)) {
    const factor = 0.8 + rand() * 0.4; // 0.8 to 1.2
    const currentValue = Math.round(recipe.sellValue * factor);
    prices.push({
      item: key as ItemType,
      name: recipe.name,
      baseValue: recipe.sellValue,
      currentValue,
      trend: factor > 1.05 ? "up" : factor < 0.95 ? "down" : "stable",
    });
  }

  return prices;
}

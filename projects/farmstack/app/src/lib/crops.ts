import type { CropType, PlotState, ZoneId } from "@/types/game";

export interface CropDefinition {
  id: CropType;
  name: string;
  growthMs: number; // ms to grow
  seedCost: number; // coins per seed
  harvestValue: number; // coins when sold raw
  xpGain: number; // XP per harvest
  color: string; // Tailwind color class hint
}

export const CROPS: Record<CropType, CropDefinition> = {
  carrot: {
    id: "carrot",
    name: "Carrot",
    growthMs: 2 * 60 * 1000, // 2 min
    seedCost: 5,
    harvestValue: 8,
    xpGain: 5,
    color: "#F5A623",
  },
  tomato: {
    id: "tomato",
    name: "Tomato",
    growthMs: 4 * 60 * 1000, // 4 min
    seedCost: 8,
    harvestValue: 14,
    xpGain: 8,
    color: "#E53935",
  },
  wheat: {
    id: "wheat",
    name: "Wheat",
    growthMs: 5 * 60 * 1000, // 5 min
    seedCost: 6,
    harvestValue: 10,
    xpGain: 6,
    color: "#F9A825",
  },
  strawberry: {
    id: "strawberry",
    name: "Strawberry",
    growthMs: 6 * 60 * 1000, // 6 min
    seedCost: 12,
    harvestValue: 20,
    xpGain: 12,
    color: "#E91E63",
  },
  corn: {
    id: "corn",
    name: "Corn",
    growthMs: 8 * 60 * 1000, // 8 min
    seedCost: 10,
    harvestValue: 16,
    xpGain: 10,
    color: "#FDD835",
  },
};

export const CROP_ORDER: CropType[] = [
  "carrot",
  "tomato",
  "wheat",
  "strawberry",
  "corn",
];

export function getGrowthProgress(plot: PlotState): number {
  if (!plot.plantedAt || plot.status === "empty") return 0;
  if (plot.status === "ready") return 1;
  const elapsed = Date.now() - plot.plantedAt;
  return Math.min(elapsed / plot.growthDuration, 1);
}

export function isPlotReady(plot: PlotState): boolean {
  if (!plot.plantedAt || !plot.crop) return false;
  return Date.now() - plot.plantedAt >= plot.growthDuration;
}

export function makePlot(id: string, zoneId: ZoneId): PlotState {
  return {
    id,
    zoneId,
    crop: null,
    plantedAt: null,
    growthDuration: 0,
    status: "empty",
  };
}

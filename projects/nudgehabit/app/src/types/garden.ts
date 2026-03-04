export type GrowthStage = "seed" | "sprout" | "sapling" | "growing" | "blooming";

export interface PlantDefinition {
  id: string;
  name: string;
  stages: Record<GrowthStage, string>; // SVG path data per stage
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export interface GardenPlant {
  habitId: string;
  habitName: string;
  habitEmoji: string;
  consistencyScore: number;
  stage: GrowthStage;
  position: { x: number; y: number };
}

export type GardenTheme = "default" | "desert" | "ocean" | "space" | "winter";

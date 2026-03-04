// Core game types for FarmStack

export type CropType = "tomato" | "carrot" | "wheat" | "strawberry" | "corn";

export type GoodType =
  | "tomato_sauce"
  | "berry_jam"
  | "flour"
  | "cornmeal"
  | "carrot_soup"
  | "bread"
  | "strawberry_shortcake"
  | "popcorn";

export type ItemType = CropType | GoodType;

export type PlotStatus = "empty" | "growing" | "ready";

export type ZoneId = "starter" | "river" | "meadow";

export interface PlotState {
  id: string;
  zoneId: ZoneId;
  crop: CropType | null;
  plantedAt: number | null; // ms timestamp
  growthDuration: number; // ms
  status: PlotStatus;
}

export interface ZoneState {
  id: ZoneId;
  name: string;
  unlocked: boolean;
  unlockMilestone: number; // total crops harvested needed
  plots: PlotState[];
}

export interface QuestState {
  id: string;
  description: string;
  type: "harvest" | "craft" | "sell";
  targetItem: string;
  targetCount: number;
  currentCount: number;
  completed: boolean;
  reward: { coins: number; xp: number };
}

export interface GameState {
  farmName: string;
  coins: number;
  xp: number;
  level: number;
  totalHarvested: number;
  zones: ZoneState[];
  inventory: Record<ItemType, number>;
  seedStock: Record<CropType, number>;
  quests: QuestState[];
  questDate: string; // YYYY-MM-DD, resets daily
  completedMilestones: string[];
  ownedCosmetics: string[];
  lastSavedAt: number;
  tutorialStep: number; // 0 = not started, -1 = complete
  consentGiven: boolean | null; // null = not yet answered
}

import type { GameSystem, CampaignTone } from "@/types/campaign";
import type {
  EncounterDifficulty,
  GenerationType,
  LootType,
  NpcImportance,
} from "@/types/generation";

export const FREE_TIER_DAILY_LIMIT = 3;
export const PRO_TIER_DAILY_LIMIT = 100;
export const TEAM_TIER_DAILY_LIMIT = 500;

export const MAX_CAMPAIGNS_FREE = 1;
export const MAX_CAMPAIGNS_PRO = 10;
export const MAX_CAMPAIGNS_TEAM = 50;

export const GAME_SYSTEMS: { value: GameSystem; label: string }[] = [
  { value: "dnd5e", label: "D&D 5th Edition" },
  { value: "pf2e", label: "Pathfinder 2e" },
  { value: "generic", label: "System-Agnostic" },
];

export const CAMPAIGN_TONES: { value: CampaignTone; label: string }[] = [
  { value: "high_fantasy", label: "High Fantasy" },
  { value: "dark", label: "Dark & Mysterious" },
  { value: "grimdark", label: "Grimdark" },
  { value: "humorous", label: "Humorous & Lighthearted" },
  { value: "sci_fi_fantasy", label: "Sci-Fi Fantasy" },
  { value: "custom", label: "Custom" },
];

export const NPC_IMPORTANCE_LEVELS: {
  value: NpcImportance;
  label: string;
}[] = [
  { value: "minor", label: "Minor (shopkeeper, guard)" },
  { value: "supporting", label: "Supporting (quest giver, ally)" },
  { value: "major", label: "Major (villain, patron)" },
];

export const DIFFICULTY_LEVELS_DND: {
  value: EncounterDifficulty;
  label: string;
}[] = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
  { value: "deadly", label: "Deadly" },
];

export const DIFFICULTY_LEVELS_PF2E: {
  value: EncounterDifficulty;
  label: string;
}[] = [
  { value: "trivial", label: "Trivial" },
  { value: "low", label: "Low" },
  { value: "moderate", label: "Moderate" },
  { value: "severe", label: "Severe" },
  { value: "extreme", label: "Extreme" },
];

export const LOOT_TYPES: { value: LootType; label: string }[] = [
  { value: "hoard", label: "Treasure Hoard" },
  { value: "individual", label: "Individual Drop" },
  { value: "shop", label: "Shop Inventory" },
];

export const GENERATION_TYPES: {
  value: GenerationType;
  label: string;
  icon: string;
}[] = [
  { value: "npc", label: "NPC", icon: "Users" },
  { value: "encounter", label: "Encounter", icon: "Swords" },
  { value: "loot", label: "Loot", icon: "Gem" },
  { value: "recap", label: "Session Recap", icon: "ScrollText" },
];

export const ROUTES = {
  landing: "/",
  login: "/login",
  signup: "/signup",
  authCallback: "/auth/callback",
  onboarding: "/onboarding",
  dashboard: "/dashboard",
  campaigns: "/campaigns",
  campaignNew: "/campaigns/new",
  campaignDetail: "/campaigns/:id",
  generateNpc: "/generate/npc",
  generateEncounter: "/generate/encounter",
  generateLoot: "/generate/loot",
  generateRecap: "/generate/recap",
  npcGenerator: "/generate/npc",
  encounterGenerator: "/generate/encounter",
  lootGenerator: "/generate/loot",
  recapGenerator: "/generate/recap",
  library: "/library",
  settings: "/settings",
  privacy: "/privacy",
  terms: "/terms",
} as const;

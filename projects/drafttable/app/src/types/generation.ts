export type GenerationType = "npc" | "encounter" | "loot" | "recap";

export type NpcImportance = "minor" | "supporting" | "major";

export interface NPCGenerationParams {
  role: string;
  mode: "quick" | "detailed";
  traits?: string[];
  connections?: string[];
}

export interface EncounterGenerationParams {
  difficulty: string;
  environment?: string;
  narrativeContext?: string;
}

export interface LootGenerationParams {
  lootType: "hoard" | "individual" | "shop";
  partyLevel?: number;
  theme?: string;
}

export interface RecapGenerationParams {
  sessionNumber: number;
  rawNotes: string;
}

export interface MonsterEntry {
  name: string;
  count: number;
  stat_block: Record<string, unknown>;
  tactics: string;
}

export interface LootItem {
  name: string;
  description: string;
  value: string;
  rarity: string;
  mechanical_effect: string;
}

export interface GenerationResult<T> {
  data: T;
  tokensUsed: number;
  model: string;
}

export type EncounterDifficulty =
  | "easy"
  | "medium"
  | "hard"
  | "deadly"
  | "trivial"
  | "low"
  | "moderate"
  | "severe"
  | "extreme";

export type LootType = "hoard" | "individual" | "shop";

export interface Npc {
  id: string;
  campaign_id: string;
  name: string;
  race: string | null;
  gender: string | null;
  age: string | null;
  occupation: string | null;
  importance: NpcImportance;
  personality_traits: string[];
  backstory: string | null;
  secret: string | null;
  appearance: string | null;
  voice_notes: string | null;
  stat_block: Record<string, unknown> | null;
  is_saved: boolean;
  created_at: string;
}

export interface NpcFormData {
  occupation: string;
  importance: NpcImportance;
  additional_notes: string;
}

export interface Encounter {
  id: string;
  campaign_id: string;
  difficulty: EncounterDifficulty;
  environment: string | null;
  narrative_hook: string | null;
  monsters: MonsterEntry[];
  terrain_details: string | null;
  tactical_notes: string | null;
  xp_reward: number | null;
  is_saved: boolean;
  created_at: string;
}

export interface EncounterFormData {
  difficulty: EncounterDifficulty;
  environment: string;
  theme: string;
}

export interface LootTable {
  id: string;
  campaign_id: string;
  loot_type: LootType;
  party_level: number | null;
  items: LootItem[];
  total_value: string | null;
  is_saved: boolean;
  created_at: string;
}

export interface LootFormData {
  loot_type: LootType;
  party_level: number;
}

export interface SessionRecap {
  id: string;
  campaign_id: string;
  session_number: number | null;
  raw_notes: string;
  summary: string | null;
  key_events: string[];
  new_npcs: string[];
  new_locations: string[];
  unresolved_threads: string[];
  created_at: string;
}

export interface RecapFormData {
  session_number: number;
  raw_notes: string;
}

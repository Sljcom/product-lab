export type GameSystem = "dnd5e" | "pf2e" | "generic";

export type CampaignTone =
  | "high_fantasy"
  | "dark"
  | "grimdark"
  | "humorous"
  | "sci_fi_fantasy"
  | "custom";

export interface PartyDetails {
  size: number;
  level: number;
  classes: string[];
}

export interface NPCSummary {
  name: string;
  role: string;
  relationship: string;
}

export interface LocationSummary {
  name: string;
  type: string;
  significance: string;
}

export interface FactionSummary {
  name: string;
  alignment: string;
  goals: string;
}

export interface CampaignContext {
  worldDescription: string;
  tone: CampaignTone;
  partyDetails: PartyDetails;
  npcs: NPCSummary[];
  locations: LocationSummary[];
  factions: FactionSummary[];
  recentEvents: string[];
  customNotes: string | null;
}

export interface Campaign {
  id: string;
  user_id: string;
  name: string;
  game_system: GameSystem;
  setting_description: string | null;
  tone: CampaignTone;
  custom_tone: string | null;
  party_size: number | null;
  party_level: number | null;
  party_classes: string[];
  context_summary: string | null;
  created_at: string;
  updated_at: string;
}

export interface CampaignFormData {
  name: string;
  game_system: GameSystem;
  setting_description: string;
  tone: CampaignTone;
  custom_tone: string;
  party_size: number;
  party_level: number;
  party_classes: string[];
}

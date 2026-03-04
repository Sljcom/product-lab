import type { GameSystem, CampaignTone } from "./campaign.ts";
import type { GenerationType, MonsterEntry, LootItem } from "./generation.ts";
import type { SubscriptionTier } from "./user.ts";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string | null;
          subscription_tier: SubscriptionTier;
          subscription_expires_at: string | null;
          stripe_customer_id: string | null;
          daily_generations_used: number;
          daily_generations_reset_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name?: string | null;
          subscription_tier?: SubscriptionTier;
          subscription_expires_at?: string | null;
          stripe_customer_id?: string | null;
          daily_generations_used?: number;
          daily_generations_reset_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string | null;
          subscription_tier?: SubscriptionTier;
          subscription_expires_at?: string | null;
          stripe_customer_id?: string | null;
          daily_generations_used?: number;
          daily_generations_reset_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      campaigns: {
        Row: {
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
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          game_system: GameSystem;
          setting_description?: string | null;
          tone: CampaignTone;
          custom_tone?: string | null;
          party_size?: number | null;
          party_level?: number | null;
          party_classes?: string[];
          context_summary?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          game_system?: GameSystem;
          setting_description?: string | null;
          tone?: CampaignTone;
          custom_tone?: string | null;
          party_size?: number | null;
          party_level?: number | null;
          party_classes?: string[];
          context_summary?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      npcs: {
        Row: {
          id: string;
          campaign_id: string;
          name: string;
          race: string | null;
          gender: string | null;
          age: string | null;
          occupation: string | null;
          importance: "minor" | "supporting" | "major";
          personality_traits: string[];
          backstory: string | null;
          secret: string | null;
          appearance: string | null;
          voice_notes: string | null;
          stat_block: Record<string, unknown> | null;
          is_saved: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          campaign_id: string;
          name: string;
          race?: string | null;
          gender?: string | null;
          age?: string | null;
          occupation?: string | null;
          importance: "minor" | "supporting" | "major";
          personality_traits?: string[];
          backstory?: string | null;
          secret?: string | null;
          appearance?: string | null;
          voice_notes?: string | null;
          stat_block?: Record<string, unknown> | null;
          is_saved?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          campaign_id?: string;
          name?: string;
          race?: string | null;
          gender?: string | null;
          age?: string | null;
          occupation?: string | null;
          importance?: "minor" | "supporting" | "major";
          personality_traits?: string[];
          backstory?: string | null;
          secret?: string | null;
          appearance?: string | null;
          voice_notes?: string | null;
          stat_block?: Record<string, unknown> | null;
          is_saved?: boolean;
          created_at?: string;
        };
      };
      encounters: {
        Row: {
          id: string;
          campaign_id: string;
          difficulty: string;
          environment: string | null;
          narrative_hook: string | null;
          monsters: MonsterEntry[];
          terrain_details: string | null;
          tactical_notes: string | null;
          xp_reward: number | null;
          is_saved: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          campaign_id: string;
          difficulty: string;
          environment?: string | null;
          narrative_hook?: string | null;
          monsters?: MonsterEntry[];
          terrain_details?: string | null;
          tactical_notes?: string | null;
          xp_reward?: number | null;
          is_saved?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          campaign_id?: string;
          difficulty?: string;
          environment?: string | null;
          narrative_hook?: string | null;
          monsters?: MonsterEntry[];
          terrain_details?: string | null;
          tactical_notes?: string | null;
          xp_reward?: number | null;
          is_saved?: boolean;
          created_at?: string;
        };
      };
      loot_tables: {
        Row: {
          id: string;
          campaign_id: string;
          loot_type: "hoard" | "individual" | "shop";
          party_level: number | null;
          items: LootItem[];
          total_value: string | null;
          is_saved: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          campaign_id: string;
          loot_type: "hoard" | "individual" | "shop";
          party_level?: number | null;
          items?: LootItem[];
          total_value?: string | null;
          is_saved?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          campaign_id?: string;
          loot_type?: "hoard" | "individual" | "shop";
          party_level?: number | null;
          items?: LootItem[];
          total_value?: string | null;
          is_saved?: boolean;
          created_at?: string;
        };
      };
      session_recaps: {
        Row: {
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
        };
        Insert: {
          id?: string;
          campaign_id: string;
          session_number?: number | null;
          raw_notes: string;
          summary?: string | null;
          key_events?: string[];
          new_npcs?: string[];
          new_locations?: string[];
          unresolved_threads?: string[];
          created_at?: string;
        };
        Update: {
          id?: string;
          campaign_id?: string;
          session_number?: number | null;
          raw_notes?: string;
          summary?: string | null;
          key_events?: string[];
          new_npcs?: string[];
          new_locations?: string[];
          unresolved_threads?: string[];
          created_at?: string;
        };
      };
      generations: {
        Row: {
          id: string;
          user_id: string;
          campaign_id: string;
          generation_type: GenerationType;
          tokens_used: number;
          model_used: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          campaign_id: string;
          generation_type: GenerationType;
          tokens_used: number;
          model_used: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          campaign_id?: string;
          generation_type?: GenerationType;
          tokens_used?: number;
          model_used?: string;
          created_at?: string;
        };
      };
    };
  };
}

export type Tables = Database["public"]["Tables"];
export type TableName = keyof Tables;

export type Row<T extends TableName> = Tables[T]["Row"];
export type Insert<T extends TableName> = Tables[T]["Insert"];
export type Update<T extends TableName> = Tables[T]["Update"];

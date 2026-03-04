export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AestheticTag =
  | "warm-artisan"
  | "minimal-tech"
  | "bold-playful"
  | "professional-clean"
  | "natural-organic";

export interface PaletteJson {
  primary: string;
  secondary: string;
  accent: string;
  neutralLight: string;
  neutralDark: string;
  raw?: string[];
}

export interface FontsJson {
  heading: string;
  body: string;
  headingWeight: number;
  bodyWeight: number;
  pairingId: string;
}

// Supabase database type definition
// NOTE: palette_json and fonts_json are stored as JSONB; the Supabase client
// returns them as unknown/Json at runtime; we cast them in useSavedKits.
export interface Database {
  public: {
    Tables: {
      brand_kits: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          palette_json: Json;
          fonts_json: Json;
          aesthetic_tag: string | null;
          brand_name: string | null;
          source_image_hash: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          name?: string;
          palette_json: Json;
          fonts_json: Json;
          aesthetic_tag?: string | null;
          brand_name?: string | null;
          source_image_hash?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          palette_json?: Json;
          fonts_json?: Json;
          aesthetic_tag?: string | null;
          brand_name?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          is_pro: boolean;
          stripe_customer_id: string | null;
          pro_expires_at: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          is_pro?: boolean;
          stripe_customer_id?: string | null;
          pro_expires_at?: string | null;
          created_at?: string;
        };
        Update: {
          is_pro?: boolean;
          stripe_customer_id?: string | null;
          pro_expires_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export interface Color {
  hex: string;
  name: string;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface OKLCH {
  l: number;
  c: number;
  h: number;
}

export type HarmonyType =
  | "complementary"
  | "analogous"
  | "triadic"
  | "split-complementary"
  | "tetradic"
  | "monochromatic";

export type GeneratorMode = "theory" | "photo" | "mood";

export type ExportFormat = "css" | "tailwind" | "scss" | "json";

export interface Palette {
  id: string;
  creator_id: string | null;
  colors: Color[];
  name: string;
  tags: string[];
  harmony: string;
  is_public: boolean;
  likes_count: number;
  saves_count: number;
  created_at: string;
}

export interface PaletteWithCreator extends Palette {
  creator: {
    username: string;
    display_name: string;
    avatar_url: string | null;
  } | null;
}

export interface Collection {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
  palette_count?: number;
}

export type FeedSort = "trending" | "newest" | "popular";

export type MoodTag =
  | "warm"
  | "cool"
  | "earthy"
  | "vibrant"
  | "pastel"
  | "dark"
  | "neon"
  | "minimal"
  | "retro";

export interface ContrastResult {
  ratio: number;
  aa: boolean;
  aaa: boolean;
  aaLarge: boolean;
  aaaLarge: boolean;
}

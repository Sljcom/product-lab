import type { AestheticTag } from "@/types/supabase";

export interface FontPairing {
  id: string;
  heading: string;
  body: string;
  headingWeight: number;
  bodyWeight: number;
  aesthetics: AestheticTag[];
  personality: string;
  headingGoogleFont: string;
  bodyGoogleFont: string;
}

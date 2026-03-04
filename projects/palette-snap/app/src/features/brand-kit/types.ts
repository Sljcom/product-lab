import type { ExtractedColor } from "@/features/color-extraction/types";
import type { FontPairing } from "@/features/font-pairing/types";
import type { AestheticTag } from "@/types/supabase";

export interface BrandKit {
  colors: ExtractedColor[];
  selectedPairing: FontPairing | null;
  aestheticTag: AestheticTag | null;
  brandName: string;
  imageUrl: string | null;
  imageFile: File | null;
}

export interface SavedKit {
  id: string;
  name: string;
  colors: ExtractedColor[];
  selectedPairing: FontPairing;
  aestheticTag: AestheticTag | null;
  brandName: string;
  createdAt: string;
}

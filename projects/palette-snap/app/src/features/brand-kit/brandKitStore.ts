import { create } from "zustand";
import type { BrandKit } from "./types";
import type { ExtractedColor } from "@/features/color-extraction/types";
import type { FontPairing } from "@/features/font-pairing/types";
import type { AestheticTag } from "@/types/supabase";

interface BrandKitStore {
  kit: BrandKit;
  setColors: (colors: ExtractedColor[]) => void;
  setPairing: (pairing: FontPairing) => void;
  setAestheticTag: (tag: AestheticTag | null) => void;
  setBrandName: (name: string) => void;
  setImageUrl: (url: string | null) => void;
  setImageFile: (file: File | null) => void;
  updateColor: (index: number, hex: string) => void;
  reset: () => void;
}

const defaultKit: BrandKit = {
  colors: [],
  selectedPairing: null,
  aestheticTag: null,
  brandName: "",
  imageUrl: null,
  imageFile: null,
};

export const useBrandKitStore = create<BrandKitStore>((set) => ({
  kit: defaultKit,

  setColors: (colors) =>
    set((state) => ({ kit: { ...state.kit, colors } })),

  setPairing: (selectedPairing) =>
    set((state) => ({ kit: { ...state.kit, selectedPairing } })),

  setAestheticTag: (aestheticTag) =>
    set((state) => ({ kit: { ...state.kit, aestheticTag } })),

  setBrandName: (brandName) =>
    set((state) => ({ kit: { ...state.kit, brandName } })),

  setImageUrl: (imageUrl) =>
    set((state) => ({ kit: { ...state.kit, imageUrl } })),

  setImageFile: (imageFile) =>
    set((state) => ({ kit: { ...state.kit, imageFile } })),

  updateColor: (index, hex) =>
    set((state) => {
      const colors = [...state.kit.colors];
      const existing = colors[index];
      if (existing) {
        colors[index] = { ...existing, hex };
      }
      return { kit: { ...state.kit, colors } };
    }),

  reset: () => set({ kit: defaultKit }),
}));

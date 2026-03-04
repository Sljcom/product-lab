"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AIStyle } from "@/types/design";

interface DesignPosition {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

export type BlendMode = "normal" | "multiply" | "screen" | "overlay" | "darken" | "color-burn";

interface TextOverlay {
  text: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  position: DesignPosition;
}

interface DesignState {
  productId: string | null;
  designImageUrl: string | null;
  originalImageUrl: string | null;
  aiPrompt: string | null;
  aiStyle: AIStyle | null;
  isAiGenerated: boolean;
  position: DesignPosition;
  textOverlay: TextOverlay | null;
  isProcessing: boolean;
  savedAt: number | null;
  blendMode: BlendMode;
  designOpacity: number;

  setProductId: (id: string) => void;
  setDesignImage: (url: string, isAi: boolean) => void;
  setOriginalImage: (url: string) => void;
  setAiPrompt: (prompt: string) => void;
  setAiStyle: (style: AIStyle) => void;
  setPosition: (pos: Partial<DesignPosition>) => void;
  setTextOverlay: (text: TextOverlay | null) => void;
  setIsProcessing: (val: boolean) => void;
  setBlendMode: (mode: BlendMode) => void;
  setDesignOpacity: (opacity: number) => void;
  reset: () => void;
  hasSavedDesign: () => boolean;
}

const defaultPosition: DesignPosition = {
  x: 50,
  y: 50,
  width: 60,
  height: 60,
  rotation: 0,
};

export const useDesign = create<DesignState>()(
  persist(
    (set, get) => ({
      productId: null,
      designImageUrl: null,
      originalImageUrl: null,
      aiPrompt: null,
      aiStyle: null,
      isAiGenerated: false,
      position: defaultPosition,
      textOverlay: null,
      isProcessing: false,
      savedAt: null,
      blendMode: "normal" as BlendMode,
      designOpacity: 100,

      setProductId: (id) => set({ productId: id }),
      setDesignImage: (url, isAi) =>
        set({ designImageUrl: url, isAiGenerated: isAi, savedAt: Date.now() }),
      setOriginalImage: (url) => set({ originalImageUrl: url, savedAt: Date.now() }),
      setAiPrompt: (prompt) => set({ aiPrompt: prompt }),
      setAiStyle: (style) => set({ aiStyle: style, savedAt: Date.now() }),
      setPosition: (pos) =>
        set((state) => ({ position: { ...state.position, ...pos }, savedAt: Date.now() })),
      setTextOverlay: (text) => set({ textOverlay: text, savedAt: Date.now() }),
      setIsProcessing: (val) => set({ isProcessing: val }),
      setBlendMode: (mode) => set({ blendMode: mode, savedAt: Date.now() }),
      setDesignOpacity: (opacity) => set({ designOpacity: opacity, savedAt: Date.now() }),
      reset: () =>
        set({
          productId: null,
          designImageUrl: null,
          originalImageUrl: null,
          aiPrompt: null,
          aiStyle: null,
          isAiGenerated: false,
          position: defaultPosition,
          textOverlay: null,
          isProcessing: false,
          savedAt: null,
          blendMode: "normal" as BlendMode,
          designOpacity: 100,
        }),
      hasSavedDesign: () => {
        const state = get();
        return !!(state.designImageUrl && state.savedAt);
      },
    }),
    {
      name: "mmm-design",
      partialize: (state) => ({
        productId: state.productId,
        designImageUrl: state.designImageUrl,
        originalImageUrl: state.originalImageUrl,
        aiPrompt: state.aiPrompt,
        aiStyle: state.aiStyle,
        isAiGenerated: state.isAiGenerated,
        position: state.position,
        textOverlay: state.textOverlay,
        savedAt: state.savedAt,
        blendMode: state.blendMode,
        designOpacity: state.designOpacity,
        // Exclude isProcessing — transient state that shouldn't persist
      }),
    }
  )
);

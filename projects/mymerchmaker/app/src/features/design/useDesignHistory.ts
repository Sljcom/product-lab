"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AIStyle } from "@/types/design";

export interface DesignHistoryEntry {
  id: string;
  imageUrl: string;
  thumbnailUrl: string;
  label: string;
  isAiGenerated: boolean;
  aiPrompt: string | null;
  aiStyle: AIStyle | null;
  createdAt: number;
}

interface DesignHistoryState {
  entries: DesignHistoryEntry[];
  addEntry: (entry: Omit<DesignHistoryEntry, "id" | "createdAt">) => void;
  removeEntry: (id: string) => void;
  clearHistory: () => void;
}

const MAX_HISTORY = 20;

export const useDesignHistory = create<DesignHistoryState>()(
  persist(
    (set) => ({
      entries: [],

      addEntry: (entry) =>
        set((state) => {
          // Avoid duplicates by checking imageUrl
          const exists = state.entries.some((e) => e.imageUrl === entry.imageUrl);
          if (exists) return state;

          const newEntry: DesignHistoryEntry = {
            ...entry,
            id: crypto.randomUUID(),
            createdAt: Date.now(),
          };

          // Prepend new entry, cap at MAX_HISTORY
          const entries = [newEntry, ...state.entries].slice(0, MAX_HISTORY);
          return { entries };
        }),

      removeEntry: (id) =>
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== id),
        })),

      clearHistory: () => set({ entries: [] }),
    }),
    {
      name: "mmm-design-history",
    }
  )
);

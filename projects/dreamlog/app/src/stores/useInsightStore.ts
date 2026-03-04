import { create } from "zustand";
import type { Correlation, Insight, WeeklySummary } from "@/types/insight";

interface InsightState {
  correlations: Correlation[];
  insights: Insight[];
  weeklySummary: WeeklySummary | null;
  isAnalyzing: boolean;
  lastAnalyzed: string | null;
  setCorrelations: (correlations: Correlation[]) => void;
  setInsights: (insights: Insight[]) => void;
  setWeeklySummary: (summary: WeeklySummary | null) => void;
  setIsAnalyzing: (v: boolean) => void;
  setLastAnalyzed: (date: string) => void;
}

export const useInsightStore = create<InsightState>((set) => ({
  correlations: [],
  insights: [],
  weeklySummary: null,
  isAnalyzing: false,
  lastAnalyzed: null,
  setCorrelations: (correlations) => set({ correlations }),
  setInsights: (insights) => set({ insights }),
  setWeeklySummary: (summary) => set({ weeklySummary: summary }),
  setIsAnalyzing: (v) => set({ isAnalyzing: v }),
  setLastAnalyzed: (date) => set({ lastAnalyzed: date }),
}));

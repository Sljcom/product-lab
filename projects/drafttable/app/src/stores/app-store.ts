import { create } from "zustand";
import type { Campaign } from "@/types/campaign";

type ToastType = "success" | "error" | "info";

interface Toast {
  message: string;
  type: ToastType;
}

interface GenerationCount {
  used: number;
  max: number;
  resetsAt: string | null;
}

interface AppState {
  activeCampaignId: string | null;
  currentCampaign: Campaign | null;
  sidebarOpen: boolean;
  generationCount: GenerationCount;
  toast: Toast | null;
  setActiveCampaign: (id: string | null) => void;
  setCurrentCampaign: (campaign: Campaign | null) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  updateGenerationCount: (count: GenerationCount) => void;
  incrementGenerationCount: () => void;
  showToast: (message: string, type: ToastType) => void;
  clearToast: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeCampaignId: null,
  currentCampaign: null,
  sidebarOpen: false,
  generationCount: { used: 0, max: 3, resetsAt: null },
  toast: null,
  setActiveCampaign: (activeCampaignId) => set({ activeCampaignId }),
  setCurrentCampaign: (currentCampaign) =>
    set({ currentCampaign, activeCampaignId: currentCampaign?.id ?? null }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  updateGenerationCount: (generationCount) => set({ generationCount }),
  incrementGenerationCount: () =>
    set((state) => ({
      generationCount: {
        ...state.generationCount,
        used: state.generationCount.used + 1,
      },
    })),
  showToast: (message, type) => set({ toast: { message, type } }),
  clearToast: () => set({ toast: null }),
}));

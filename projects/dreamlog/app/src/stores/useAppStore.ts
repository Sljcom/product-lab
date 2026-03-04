import { create } from "zustand";
import type { ThemeMode, ProStatus } from "@/types/settings";

interface AppState {
  theme: ThemeMode;
  onboardingComplete: boolean;
  proStatus: ProStatus;
  isInitialized: boolean;
  setTheme: (theme: ThemeMode) => void;
  setOnboardingComplete: (complete: boolean) => void;
  setProStatus: (status: ProStatus) => void;
  setInitialized: (initialized: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: "dark",
  onboardingComplete: false,
  proStatus: "free",
  isInitialized: false,
  setTheme: (theme) => {
    set({ theme });
    if (theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  },
  setOnboardingComplete: (complete) => set({ onboardingComplete: complete }),
  setProStatus: (status) => set({ proStatus: status }),
  setInitialized: (initialized) => set({ isInitialized: initialized }),
}));

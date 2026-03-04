import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserProfile, SubscriptionTier } from "@/types";

interface AppState {
  // Auth
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;

  // Subscription
  tier: SubscriptionTier;
  setTier: (tier: SubscriptionTier) => void;

  // Map filters
  timeFilter: "7d" | "30d" | "90d" | "all";
  setTimeFilter: (filter: "7d" | "30d" | "90d" | "all") => void;
  moodFilter: number[] | null; // null = all moods
  setMoodFilter: (filter: number[] | null) => void;

  // Cookie consent
  cookieConsent: "accepted" | "rejected" | null;
  setCookieConsent: (consent: "accepted" | "rejected") => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),

      tier: "free",
      setTier: (tier) => set({ tier }),

      timeFilter: "30d",
      setTimeFilter: (timeFilter) => set({ timeFilter }),
      moodFilter: null,
      setMoodFilter: (moodFilter) => set({ moodFilter }),

      cookieConsent: null,
      setCookieConsent: (cookieConsent) => set({ cookieConsent }),
    }),
    {
      name: "moodmap-prefs",
      partialize: (state) => ({
        timeFilter: state.timeFilter,
        cookieConsent: state.cookieConsent,
      }),
    }
  )
);

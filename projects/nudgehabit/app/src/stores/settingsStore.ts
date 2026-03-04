import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ThemeMode } from "@/types/settings";
import type { GardenTheme } from "@/types/garden";

interface SettingsState {
  adhdMode: boolean;
  theme: ThemeMode;
  gardenTheme: GardenTheme;
  reminderTimes: Record<string, string>;
  onboardingComplete: boolean;
  cookieConsentGiven: boolean;

  setAdhdMode: (enabled: boolean) => void;
  setTheme: (theme: ThemeMode) => void;
  setGardenTheme: (theme: GardenTheme) => void;
  setReminderTime: (habitId: string, time: string) => void;
  removeReminderTime: (habitId: string) => void;
  completeOnboarding: () => void;
  setCookieConsent: (given: boolean) => void;
  resetSettings: () => void;
}

const initialState = {
  adhdMode: false,
  theme: "system" as ThemeMode,
  gardenTheme: "default" as GardenTheme,
  reminderTimes: {} as Record<string, string>,
  onboardingComplete: false,
  cookieConsentGiven: false,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...initialState,

      setAdhdMode: (enabled) => set({ adhdMode: enabled }),
      setTheme: (theme) => set({ theme }),
      setGardenTheme: (gardenTheme) => set({ gardenTheme }),
      setReminderTime: (habitId, time) =>
        set((state) => ({
          reminderTimes: { ...state.reminderTimes, [habitId]: time },
        })),
      removeReminderTime: (habitId) =>
        set((state) => {
          const copy = { ...state.reminderTimes };
          delete copy[habitId];
          return { reminderTimes: copy };
        }),
      completeOnboarding: () => set({ onboardingComplete: true }),
      setCookieConsent: (given) => set({ cookieConsentGiven: given }),
      resetSettings: () => set(initialState),
    }),
    {
      name: "nudgehabit-settings",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

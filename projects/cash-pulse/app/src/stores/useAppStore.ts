import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppSettings, Currency, BudgetPeriod } from "@/types/app.ts";

interface AppStore extends AppSettings {
  setCurrency: (currency: Currency) => void;
  setBudgetPeriod: (period: BudgetPeriod) => void;
  completeOnboarding: () => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
  resetAll: () => void;
}

const defaults: AppSettings = {
  currency: "USD",
  budgetPeriod: "monthly",
  hasCompletedOnboarding: false,
  theme: "system",
};

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      ...defaults,
      setCurrency: (currency) => set({ currency }),
      setBudgetPeriod: (period) => set({ budgetPeriod: period }),
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      setTheme: (theme) => set({ theme }),
      resetAll: () => set(defaults),
    }),
    { name: "cashpulse-settings" },
  ),
);

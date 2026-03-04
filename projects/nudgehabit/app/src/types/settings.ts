import type { GardenTheme } from "./garden";

export type ThemeMode = "light" | "dark" | "system";

export type SubscriptionPlan = "free" | "monthly" | "annual" | "lifetime";

export interface UserSettings {
  adhdMode: boolean;
  theme: ThemeMode;
  gardenTheme: GardenTheme;
  reminderTimes: Record<string, string>; // habitId → HH:MM
  onboardingComplete: boolean;
  cookieConsentGiven: boolean;
}

export interface AuthState {
  isLoggedIn: boolean;
  userId: string | null;
  email: string | null;
  isPro: boolean;
  plan: SubscriptionPlan;
  subscriptionId: string | null;
}

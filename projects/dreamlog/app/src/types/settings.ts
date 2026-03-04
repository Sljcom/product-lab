export type ThemeMode = "dark" | "light" | "system";
export type ProStatus = "free" | "monthly" | "annual" | "lifetime";

export interface UserSettings {
  theme: ThemeMode;
  reminderTime: string;
  reminderEnabled: boolean;
  onboardingComplete: boolean;
  proStatus: ProStatus;
  proActivatedAt?: string;
  dataRetentionDays: number;
}

export const DEFAULT_SETTINGS: UserSettings = {
  theme: "dark",
  reminderTime: "08:00",
  reminderEnabled: true,
  onboardingComplete: false,
  proStatus: "free",
  dataRetentionDays: 14,
};

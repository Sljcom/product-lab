export type Category =
  | "work"
  | "social"
  | "entertainment"
  | "news"
  | "shopping"
  | "other";

export interface SiteTime {
  domain: string;
  seconds: number;
  category: Category;
  favicon?: string;
}

export interface FocusSession {
  startedAt: number;
  endedAt: number | null;
  duration: number;
  blockedSites: string[];
  completed: boolean;
}

export interface DailyData {
  date: string;
  sites: Record<string, number>;
  categories: Record<Category, number>;
  breaks: { taken: number; suggested: number };
  focusSessions: FocusSession[];
  totalSeconds: number;
}

export interface FocusModeState {
  active: boolean;
  startedAt: number | null;
  duration: number;
  blockedSites: string[];
}

export interface UserSettings {
  breakInterval: number;
  focusDuration: number;
  blockedSites: string[];
  categoryOverrides: Record<string, Category>;
  theme: "light" | "dark" | "system";
  notificationsEnabled: boolean;
  dataRetentionDays: number;
}

export interface PremiumState {
  isActive: boolean;
  licenseKey: string | null;
  activatedAt: number | null;
}

export interface StorageSchema {
  daily: Record<string, DailyData>;
  settings: UserSettings;
  focusMode: FocusModeState;
  premium: PremiumState;
  lastBreakAt: number;
  isFirstRun: boolean;
}

export interface Exercise {
  id: string;
  title: string;
  instruction: string;
  durationSeconds: number;
  category: "eyes" | "neck" | "shoulders" | "wrists" | "breathing" | "legs";
}

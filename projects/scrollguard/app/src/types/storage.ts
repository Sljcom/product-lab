import type { ContentCategory } from "./categories";

export interface SiteEntry {
  domain: string;
  category: ContentCategory;
  minutes: number;
}

export interface DailySummary {
  date: string; // "YYYY-MM-DD"
  totalMinutes: number;
  categories: Record<ContentCategory, number>; // minutes per category
  topSites: SiteEntry[];
}

export interface TrackingState {
  isActive: boolean;
  currentDomain: string | null;
  currentCategory: ContentCategory | null;
  startTime: number | null; // timestamp when current domain tracking started
}

export interface UserSettings {
  budgets: Record<ContentCategory, number | null>; // null = no limit, number = minutes
  nudgeThresholds: number[]; // e.g., [90, 100, 150] (percentages)
  nudgeCooldownMinutes: number;
  excludedDomains: string[];
  isPaused: boolean;
  darkMode: "system" | "light" | "dark";
  dataRetentionDays: number; // 7 free, 365 pro
}

export interface CategoryOverrides {
  [domain: string]: ContentCategory;
}

export interface NudgeDismissals {
  [category: string]: number; // category → timestamp of last dismissal
}

export function createEmptyDailySummary(date: string): DailySummary {
  return {
    date,
    totalMinutes: 0,
    categories: {
      social: 0,
      news: 0,
      entertainment: 0,
      work: 0,
      learning: 0,
      shopping: 0,
      other: 0,
    },
    topSites: [],
  };
}

export function createDefaultSettings(): UserSettings {
  return {
    budgets: {
      social: null,
      news: null,
      entertainment: null,
      work: null,
      learning: null,
      shopping: null,
      other: null,
    },
    nudgeThresholds: [90, 100, 150],
    nudgeCooldownMinutes: 15,
    excludedDomains: [],
    isPaused: false,
    darkMode: "system",
    dataRetentionDays: 7,
  };
}

export function createDefaultTrackingState(): TrackingState {
  return {
    isActive: true,
    currentDomain: null,
    currentCategory: null,
    startTime: null,
  };
}

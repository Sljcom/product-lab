import { STORAGE_KEYS, dailyKey } from "@/lib/storage-keys";
import type {
  DailySummary,
  TrackingState,
  UserSettings,
  CategoryOverrides,
  NudgeDismissals,
} from "@/types";
import {
  createEmptyDailySummary,
  createDefaultSettings,
  createDefaultTrackingState,
} from "@/types";

export async function getDailySummary(date: string): Promise<DailySummary> {
  const key = dailyKey(date);
  const result = await chrome.storage.local.get(key);
  const data = result[key] as DailySummary | undefined;
  return data ?? createEmptyDailySummary(date);
}

export async function saveDailySummary(summary: DailySummary): Promise<void> {
  const key = dailyKey(summary.date);
  await chrome.storage.local.set({ [key]: summary });
}

export async function getTrackingState(): Promise<TrackingState> {
  const result = await chrome.storage.local.get(STORAGE_KEYS.tracking);
  const data = result[STORAGE_KEYS.tracking] as TrackingState | undefined;
  return data ?? createDefaultTrackingState();
}

export async function saveTrackingState(state: TrackingState): Promise<void> {
  await chrome.storage.local.set({ [STORAGE_KEYS.tracking]: state });
}

export async function getSettings(): Promise<UserSettings> {
  const result = await chrome.storage.local.get(STORAGE_KEYS.settings);
  const data = result[STORAGE_KEYS.settings] as UserSettings | undefined;
  return data ?? createDefaultSettings();
}

export async function saveSettings(settings: UserSettings): Promise<void> {
  await chrome.storage.local.set({ [STORAGE_KEYS.settings]: settings });
}

export async function getCategoryOverrides(): Promise<CategoryOverrides> {
  const result = await chrome.storage.local.get(STORAGE_KEYS.overrides);
  const data = result[STORAGE_KEYS.overrides] as CategoryOverrides | undefined;
  return data ?? {};
}

export async function saveCategoryOverrides(
  overrides: CategoryOverrides,
): Promise<void> {
  await chrome.storage.local.set({ [STORAGE_KEYS.overrides]: overrides });
}

export async function getNudgeDismissals(): Promise<NudgeDismissals> {
  const result = await chrome.storage.local.get(STORAGE_KEYS.nudgeDismissed);
  const data = result[STORAGE_KEYS.nudgeDismissed] as
    | NudgeDismissals
    | undefined;
  return data ?? {};
}

export async function saveNudgeDismissals(
  dismissals: NudgeDismissals,
): Promise<void> {
  await chrome.storage.local.set({
    [STORAGE_KEYS.nudgeDismissed]: dismissals,
  });
}

export async function getOnboarded(): Promise<boolean> {
  const result = await chrome.storage.local.get(STORAGE_KEYS.onboarded);
  return (result[STORAGE_KEYS.onboarded] as boolean | undefined) ?? false;
}

export async function setOnboarded(value: boolean): Promise<void> {
  await chrome.storage.local.set({ [STORAGE_KEYS.onboarded]: value });
}

export async function clearAllData(): Promise<void> {
  await chrome.storage.local.clear();
}

export async function purgeOldData(retentionDays: number): Promise<void> {
  const allKeys = await chrome.storage.local.get(null);
  const now = new Date();
  const keysToRemove: string[] = [];

  for (const key of Object.keys(allKeys)) {
    if (key.startsWith(STORAGE_KEYS.dailyPrefix)) {
      const dateStr = key.replace(STORAGE_KEYS.dailyPrefix, "");
      const date = new Date(dateStr + "T00:00:00");
      const diffDays = Math.floor(
        (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
      );
      if (diffDays > retentionDays) {
        keysToRemove.push(key);
      }
    }
  }

  if (keysToRemove.length > 0) {
    await chrome.storage.local.remove(keysToRemove);
  }
}

import type {
  DailyData,
  UserSettings,
  FocusModeState,
  Category,
} from "./types.ts";
import { DEFAULT_SETTINGS } from "./constants.ts";

/** Returns YYYY-MM-DD in the user's local timezone (not UTC). */
function localDateKey(date: Date = new Date()): string {
  return date.toLocaleDateString("en-CA");
}

function todayKey(): string {
  return localDateKey();
}

function emptyDailyData(date: string): DailyData {
  return {
    date,
    sites: {},
    categories: {
      work: 0,
      social: 0,
      entertainment: 0,
      news: 0,
      shopping: 0,
      other: 0,
    },
    breaks: { taken: 0, suggested: 0 },
    focusSessions: [],
    totalSeconds: 0,
  };
}

export async function getSettings(): Promise<UserSettings> {
  const result = await chrome.storage.local.get("settings");
  return (result["settings"] as UserSettings | undefined) ?? DEFAULT_SETTINGS;
}

export async function saveSettings(
  settings: Partial<UserSettings>
): Promise<UserSettings> {
  const current = await getSettings();
  const merged = { ...current, ...settings };
  await chrome.storage.local.set({ settings: merged });
  return merged;
}

export async function getTodayData(): Promise<DailyData> {
  const key = todayKey();
  const result = await chrome.storage.local.get("daily");
  const daily = (result["daily"] as Record<string, DailyData> | undefined) ?? {};
  return daily[key] ?? emptyDailyData(key);
}

export async function getDailyData(date: string): Promise<DailyData> {
  const result = await chrome.storage.local.get("daily");
  const daily = (result["daily"] as Record<string, DailyData> | undefined) ?? {};
  return daily[date] ?? emptyDailyData(date);
}

export async function getWeekData(): Promise<DailyData[]> {
  const result = await chrome.storage.local.get("daily");
  const daily = (result["daily"] as Record<string, DailyData> | undefined) ?? {};
  const days: DailyData[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = localDateKey(d);
    days.push(daily[key] ?? emptyDailyData(key));
  }
  return days;
}

export async function saveDailyData(data: DailyData): Promise<void> {
  const result = await chrome.storage.local.get("daily");
  const daily = (result["daily"] as Record<string, DailyData> | undefined) ?? {};
  daily[data.date] = data;
  await chrome.storage.local.set({ daily });
}

export async function addTimeToSite(
  domain: string,
  seconds: number,
  category: Category
): Promise<void> {
  const data = await getTodayData();
  data.sites[domain] = (data.sites[domain] ?? 0) + seconds;
  data.categories[category] = (data.categories[category] ?? 0) + seconds;
  data.totalSeconds += seconds;
  await saveDailyData(data);
}

export async function recordBreakSuggested(): Promise<void> {
  const data = await getTodayData();
  data.breaks.suggested += 1;
  await saveDailyData(data);
  await chrome.storage.local.set({ lastBreakAt: Date.now() });
}

export async function recordBreakTaken(): Promise<void> {
  const data = await getTodayData();
  data.breaks.taken += 1;
  await saveDailyData(data);
}

export async function getFocusMode(): Promise<FocusModeState> {
  const result = await chrome.storage.local.get("focusMode");
  return (
    (result["focusMode"] as FocusModeState | undefined) ?? {
      active: false,
      startedAt: null,
      duration: 25,
      blockedSites: [],
    }
  );
}

export async function setFocusMode(state: FocusModeState): Promise<void> {
  await chrome.storage.local.set({ focusMode: state });
}

export async function getIsFirstRun(): Promise<boolean> {
  const result = await chrome.storage.local.get("isFirstRun");
  return (result["isFirstRun"] as boolean | undefined) ?? true;
}

export async function setFirstRunComplete(): Promise<void> {
  await chrome.storage.local.set({ isFirstRun: false });
}

export async function clearAllData(): Promise<void> {
  await chrome.storage.local.clear();
}

export async function exportData(): Promise<string> {
  const result = await chrome.storage.local.get(null);
  return JSON.stringify(result, null, 2);
}

export async function cleanOldData(retentionDays: number): Promise<void> {
  const result = await chrome.storage.local.get("daily");
  const daily = (result["daily"] as Record<string, DailyData> | undefined) ?? {};
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - retentionDays);
  const cutoffKey = localDateKey(cutoff);

  let changed = false;
  for (const key of Object.keys(daily)) {
    if (key < cutoffKey) {
      delete daily[key];
      changed = true;
    }
  }

  if (changed) {
    await chrome.storage.local.set({ daily });
  }
}

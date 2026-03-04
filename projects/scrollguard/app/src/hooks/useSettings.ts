import { useStorageData } from "./useStorageData";
import { STORAGE_KEYS } from "@/lib/storage-keys";
import { createDefaultSettings } from "@/types";
import type { UserSettings } from "@/types";

export function useSettings(): {
  settings: UserSettings;
  isLoading: boolean;
  updateSettings: (updates: Partial<UserSettings>) => Promise<void>;
} {
  const { data: settings, isLoading } = useStorageData<UserSettings>(
    STORAGE_KEYS.settings,
    createDefaultSettings()
  );

  async function updateSettings(updates: Partial<UserSettings>) {
    const current = { ...settings, ...updates };
    await chrome.storage.local.set({ [STORAGE_KEYS.settings]: current });
  }

  return { settings, isLoading, updateSettings };
}

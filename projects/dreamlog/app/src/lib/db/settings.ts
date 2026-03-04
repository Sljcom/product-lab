import { getDB } from "./index";
import { type UserSettings, DEFAULT_SETTINGS } from "@/types/settings";

const SETTINGS_KEY = "user-settings";

export async function getSettings(): Promise<UserSettings> {
  const db = await getDB();
  const record = await db.get("settings", SETTINGS_KEY);
  return record?.value ?? DEFAULT_SETTINGS;
}

export async function saveSettings(
  settings: Partial<UserSettings>
): Promise<UserSettings> {
  const db = await getDB();
  const current = await getSettings();
  const updated: UserSettings = { ...current, ...settings };
  await db.put("settings", { key: SETTINGS_KEY, value: updated });
  return updated;
}

export async function resetSettings(): Promise<UserSettings> {
  const db = await getDB();
  await db.put("settings", { key: SETTINGS_KEY, value: DEFAULT_SETTINGS });
  return DEFAULT_SETTINGS;
}

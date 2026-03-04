import { getDB } from "./index";
import type { SleepLog, SleepLogInput } from "@/types/sleep-log";
import { generateId } from "@/lib/utils/dates";

export async function getAllSleepLogs(): Promise<SleepLog[]> {
  const db = await getDB();
  const logs = await db.getAllFromIndex("sleepLogs", "by-date");
  return logs.reverse();
}

export async function getSleepLogsByDateRange(
  startDate: string,
  endDate: string
): Promise<SleepLog[]> {
  const db = await getDB();
  const range = IDBKeyRange.bound(startDate, endDate);
  return db.getAllFromIndex("sleepLogs", "by-date", range);
}

export async function getSleepLogByDate(
  date: string
): Promise<SleepLog | undefined> {
  const db = await getDB();
  const index = db.transaction("sleepLogs").store.index("by-date");
  return index.get(date);
}

export async function addSleepLog(input: SleepLogInput): Promise<SleepLog> {
  const db = await getDB();
  const now = new Date().toISOString();
  const log: SleepLog = {
    ...input,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  await db.put("sleepLogs", log);
  return log;
}

export async function updateSleepLog(
  id: string,
  input: Partial<SleepLogInput>
): Promise<SleepLog | undefined> {
  const db = await getDB();
  const existing = await db.get("sleepLogs", id);
  if (!existing) return undefined;
  const updated: SleepLog = {
    ...existing,
    ...input,
    updatedAt: new Date().toISOString(),
  };
  await db.put("sleepLogs", updated);
  return updated;
}

export async function deleteSleepLog(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("sleepLogs", id);
}

export async function deleteAllSleepLogs(): Promise<void> {
  const db = await getDB();
  await db.clear("sleepLogs");
}

export async function getSleepLogCount(): Promise<number> {
  const db = await getDB();
  return db.count("sleepLogs");
}

export async function getRecentLogs(days: number): Promise<SleepLog[]> {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - days);
  const startStr = start.toISOString().split("T")[0] ?? "";
  const endStr = end.toISOString().split("T")[0] ?? "";
  return getSleepLogsByDateRange(startStr, endStr);
}

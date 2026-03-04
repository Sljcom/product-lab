import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { SleepLog } from "@/types/sleep-log";
import type { Habit } from "@/types/habit";
import type { UserSettings } from "@/types/settings";

interface DreamLogDB extends DBSchema {
  sleepLogs: {
    key: string;
    value: SleepLog;
    indexes: { "by-date": string };
  };
  habits: {
    key: string;
    value: Habit;
    indexes: { "by-sort": number };
  };
  settings: {
    key: string;
    value: { key: string; value: UserSettings };
  };
}

let dbPromise: Promise<IDBPDatabase<DreamLogDB>> | null = null;

export function getDB(): Promise<IDBPDatabase<DreamLogDB>> {
  if (!dbPromise) {
    dbPromise = openDB<DreamLogDB>("dreamlog", 1, {
      upgrade(db) {
        const logStore = db.createObjectStore("sleepLogs", { keyPath: "id" });
        logStore.createIndex("by-date", "date", { unique: true });

        const habitStore = db.createObjectStore("habits", { keyPath: "id" });
        habitStore.createIndex("by-sort", "sortOrder");

        db.createObjectStore("settings", { keyPath: "key" });
      },
    });
  }
  return dbPromise;
}

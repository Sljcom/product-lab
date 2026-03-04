import { openDB, type IDBPDatabase } from "idb";
import type { Habit, HabitEntry, GraceDay, MoodEntry } from "@/types/habit";
import { DB_NAME, DB_VERSION } from "./constants";

interface NudgeHabitDB {
  habits: {
    key: string;
    value: Habit;
    indexes: { "by-order": number };
  };
  entries: {
    key: string;
    value: HabitEntry;
    indexes: { "by-habit": string; "by-date": string };
  };
  graceDays: {
    key: string;
    value: GraceDay;
    indexes: { "by-date": string };
  };
  moodEntries: {
    key: string;
    value: MoodEntry;
    indexes: { "by-date": string };
  };
}

let dbPromise: Promise<IDBPDatabase<NudgeHabitDB>> | null = null;

function getDB(): Promise<IDBPDatabase<NudgeHabitDB>> {
  if (!dbPromise) {
    dbPromise = openDB<NudgeHabitDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("habits")) {
          const habitStore = db.createObjectStore("habits", { keyPath: "id" });
          habitStore.createIndex("by-order", "order");
        }
        if (!db.objectStoreNames.contains("entries")) {
          const entryStore = db.createObjectStore("entries", { keyPath: "id" });
          entryStore.createIndex("by-habit", "habitId");
          entryStore.createIndex("by-date", "date");
        }
        if (!db.objectStoreNames.contains("graceDays")) {
          const graceStore = db.createObjectStore("graceDays", { keyPath: "id" });
          graceStore.createIndex("by-date", "date");
        }
        if (!db.objectStoreNames.contains("moodEntries")) {
          const moodStore = db.createObjectStore("moodEntries", { keyPath: "id" });
          moodStore.createIndex("by-date", "date");
        }
      },
    });
  }
  return dbPromise;
}

export async function getAllHabits(): Promise<Habit[]> {
  const db = await getDB();
  return db.getAllFromIndex("habits", "by-order");
}

export async function getHabit(id: string): Promise<Habit | undefined> {
  const db = await getDB();
  return db.get("habits", id);
}

export async function putHabit(habit: Habit): Promise<void> {
  const db = await getDB();
  await db.put("habits", habit);
}

export async function deleteHabit(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("habits", id);
}

export async function getAllEntries(): Promise<HabitEntry[]> {
  const db = await getDB();
  return db.getAll("entries");
}

export async function getEntriesByDate(date: string): Promise<HabitEntry[]> {
  const db = await getDB();
  return db.getAllFromIndex("entries", "by-date", date);
}

export async function getEntriesByHabit(habitId: string): Promise<HabitEntry[]> {
  const db = await getDB();
  return db.getAllFromIndex("entries", "by-habit", habitId);
}

export async function putEntry(entry: HabitEntry): Promise<void> {
  const db = await getDB();
  await db.put("entries", entry);
}

export async function deleteEntry(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("entries", id);
}

export async function getAllGraceDays(): Promise<GraceDay[]> {
  const db = await getDB();
  return db.getAll("graceDays");
}

export async function putGraceDay(graceDay: GraceDay): Promise<void> {
  const db = await getDB();
  await db.put("graceDays", graceDay);
}

export async function deleteGraceDay(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("graceDays", id);
}

export async function getAllMoodEntries(): Promise<MoodEntry[]> {
  const db = await getDB();
  return db.getAll("moodEntries");
}

export async function putMoodEntry(entry: MoodEntry): Promise<void> {
  const db = await getDB();
  await db.put("moodEntries", entry);
}

export async function clearAllData(): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(["habits", "entries", "graceDays", "moodEntries"], "readwrite");
  await Promise.all([
    tx.objectStore("habits").clear(),
    tx.objectStore("entries").clear(),
    tx.objectStore("graceDays").clear(),
    tx.objectStore("moodEntries").clear(),
    tx.done,
  ]);
}

export async function exportData(): Promise<string> {
  const [habits, entries, graceDays, moodEntries] = await Promise.all([
    getAllHabits(),
    getAllEntries(),
    getAllGraceDays(),
    getAllMoodEntries(),
  ]);
  return JSON.stringify({ exportDate: new Date().toISOString(), habits, entries, graceDays, moodEntries }, null, 2);
}

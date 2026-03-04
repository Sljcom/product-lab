import { openDB, type IDBPDatabase } from "idb";
import type { MoodEntry } from "@/types";

const DB_NAME = "moodmap-db";
const DB_VERSION = 1;
const STORE_NAME = "entries";

type MoodMapDB = {
  entries: {
    key: string;
    value: MoodEntry;
    indexes: { "by-createdAt": string };
  };
};

let dbPromise: Promise<IDBPDatabase<MoodMapDB>> | null = null;

function getDB(): Promise<IDBPDatabase<MoodMapDB>> {
  if (!dbPromise) {
    dbPromise = openDB<MoodMapDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("by-createdAt", "createdAt");
      },
    });
  }
  return dbPromise;
}

export async function getAllEntries(): Promise<MoodEntry[]> {
  const db = await getDB();
  const entries = await db.getAllFromIndex(STORE_NAME, "by-createdAt");
  return entries.reverse(); // newest first
}

export async function addEntry(entry: MoodEntry): Promise<void> {
  const db = await getDB();
  await db.put(STORE_NAME, entry);
}

export async function deleteEntry(id: string): Promise<void> {
  const db = await getDB();
  await db.delete(STORE_NAME, id);
}

export async function clearAllEntries(): Promise<void> {
  const db = await getDB();
  await db.clear(STORE_NAME);
}

import { useState, useEffect, useCallback } from "react";
import { getAllEntries, addEntry, deleteEntry } from "@/lib/db";
import type { MoodEntry, MoodLevel } from "@/types";
import { generateId } from "@/lib/moodUtils";

interface UseLocalEntriesReturn {
  entries: MoodEntry[];
  loading: boolean;
  addMoodEntry: (
    moodLevel: MoodLevel,
    lat: number | null,
    lng: number | null,
    placeName: string | null,
    note: string | null
  ) => Promise<MoodEntry>;
  removeMoodEntry: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export function useLocalEntries(): UseLocalEntriesReturn {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEntries = useCallback(async () => {
    try {
      const all = await getAllEntries();
      setEntries(all);
    } catch {
      setEntries([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEntries();
  }, [loadEntries]);

  const addMoodEntry = useCallback(
    async (
      moodLevel: MoodLevel,
      lat: number | null,
      lng: number | null,
      placeName: string | null,
      note: string | null
    ): Promise<MoodEntry> => {
      const entry: MoodEntry = {
        id: generateId(),
        userId: null,
        moodLevel,
        lat,
        lng,
        placeName,
        note: note?.trim() || null,
        createdAt: new Date().toISOString(),
        syncedAt: null,
      };
      await addEntry(entry);
      setEntries((prev) => [entry, ...prev]);
      return entry;
    },
    []
  );

  const removeMoodEntry = useCallback(async (id: string): Promise<void> => {
    await deleteEntry(id);
    setEntries((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return {
    entries,
    loading,
    addMoodEntry,
    removeMoodEntry,
    refresh: loadEntries,
  };
}

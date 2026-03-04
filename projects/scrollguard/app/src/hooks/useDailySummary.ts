import { useStorageData } from "./useStorageData";
import { dailyKey } from "@/lib/storage-keys";
import { createEmptyDailySummary } from "@/types";
import type { DailySummary } from "@/types";

export function useDailySummary(date: string): {
  data: DailySummary;
  isLoading: boolean;
} {
  const key = dailyKey(date);
  return useStorageData<DailySummary>(key, createEmptyDailySummary(date));
}

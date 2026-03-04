import { useState, useEffect } from "react";
import type { DailyData } from "../shared/types.ts";
import { getTodayData } from "../shared/storage-api.ts";

export function useDailyStats() {
  const [data, setData] = useState<DailyData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTodayData().then((d) => {
      setData(d);
      setLoading(false);
    });

    // Refresh data when storage changes
    const listener = () => {
      getTodayData().then(setData);
    };
    chrome.storage.onChanged.addListener(listener);
    return () => chrome.storage.onChanged.removeListener(listener);
  }, []);

  return { data, loading };
}

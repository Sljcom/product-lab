import { useState, useEffect } from "react";

export function useStorageData<T>(key: string, fallback: T): {
  data: T;
  isLoading: boolean;
} {
  const [data, setData] = useState<T>(fallback);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    chrome.storage.local.get(key).then((result) => {
      const stored = result[key] as T | undefined;
      if (stored !== undefined) {
        setData(stored);
      }
      setIsLoading(false);
    });

    const listener = (
      changes: Record<string, chrome.storage.StorageChange>
    ) => {
      if (key in changes) {
        const change = changes[key];
        if (change?.newValue !== undefined) {
          setData(change.newValue as T);
        }
      }
    };

    chrome.storage.local.onChanged.addListener(listener);
    return () => chrome.storage.local.onChanged.removeListener(listener);
  }, [key]);

  return { data, isLoading };
}

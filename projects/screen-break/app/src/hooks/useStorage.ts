import { useState, useEffect, useCallback } from "react";

export function useStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chrome.storage.local.get(key).then((result) => {
      const stored = result[key] as T | undefined;
      if (stored !== undefined) {
        setValue(stored);
      }
      setLoading(false);
    });

    const listener = (changes: Record<string, chrome.storage.StorageChange>) => {
      if (changes[key]) {
        setValue(changes[key].newValue as T);
      }
    };

    chrome.storage.onChanged.addListener(listener);
    return () => chrome.storage.onChanged.removeListener(listener);
  }, [key]);

  const update = useCallback(
    async (newValue: T) => {
      setValue(newValue);
      await chrome.storage.local.set({ [key]: newValue });
    },
    [key]
  );

  return { value, loading, update } as const;
}

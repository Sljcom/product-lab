import { useState, useEffect, useCallback } from "react";
import type { FocusModeState } from "../shared/types.ts";
import { getFocusMode } from "../shared/storage-api.ts";

export function useFocusMode() {
  const [focusMode, setFocusMode] = useState<FocusModeState>({
    active: false,
    startedAt: null,
    duration: 25,
    blockedSites: [],
  });
  const [remainingMs, setRemainingMs] = useState<number | null>(null);

  useEffect(() => {
    getFocusMode().then(setFocusMode);

    const listener = (changes: Record<string, chrome.storage.StorageChange>) => {
      if (changes["focusMode"]) {
        setFocusMode(changes["focusMode"].newValue as FocusModeState);
      }
    };
    chrome.storage.onChanged.addListener(listener);
    return () => chrome.storage.onChanged.removeListener(listener);
  }, []);

  useEffect(() => {
    if (!focusMode.active || !focusMode.startedAt) {
      setRemainingMs(null);
      return undefined;
    }

    function updateRemaining() {
      if (!focusMode.startedAt) return;
      const endTime =
        focusMode.startedAt + focusMode.duration * 60 * 1000;
      setRemainingMs(Math.max(0, endTime - Date.now()));
    }

    updateRemaining();
    const interval = setInterval(updateRemaining, 1000);
    return () => clearInterval(interval);
  }, [focusMode.active, focusMode.startedAt, focusMode.duration]);

  const start = useCallback(
    async (duration: number, blockedSites: string[]) => {
      await chrome.runtime.sendMessage({
        type: "start-focus-session",
        duration,
        blockedSites,
      });
    },
    []
  );

  const stop = useCallback(async () => {
    await chrome.runtime.sendMessage({ type: "end-focus-session" });
  }, []);

  return { focusMode, remainingMs, start, stop };
}

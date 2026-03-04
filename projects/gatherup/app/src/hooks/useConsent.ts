"use client";

import { useState, useCallback, useSyncExternalStore } from "react";
import { getConsent, setConsent, type ConsentState } from "@/lib/consent";

function getSnapshot(): ConsentState | null {
  return getConsent();
}

function getServerSnapshot(): ConsentState | null {
  return null;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export function useConsent() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [, setTick] = useState(0);

  const updateConsent = useCallback(
    (values: Pick<ConsentState, "functional" | "analytics" | "marketing">) => {
      setConsent(values);
      setTick((t) => t + 1);
    },
    []
  );

  const acceptAll = useCallback(() => {
    updateConsent({ functional: true, analytics: true, marketing: true });
  }, [updateConsent]);

  const rejectAll = useCallback(() => {
    updateConsent({ functional: false, analytics: false, marketing: false });
  }, [updateConsent]);

  return { consent, loaded: true, hasDecided: consent !== null, updateConsent, acceptAll, rejectAll };
}

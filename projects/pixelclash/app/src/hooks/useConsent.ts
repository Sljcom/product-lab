import { useState, useCallback } from "react";
import {
  getConsent,
  setConsent,
  hasDecided,
  acceptAll,
  rejectAll,
  type ConsentState,
} from "@/lib/consent";

export function useConsent() {
  const [consent, setConsentState] = useState<ConsentState>(getConsent);
  const [decided, setDecided] = useState<boolean>(hasDecided);

  const accept = useCallback(() => {
    acceptAll();
    setConsentState(getConsent());
    setDecided(true);
  }, []);

  const reject = useCallback(() => {
    rejectAll();
    setConsentState(getConsent());
    setDecided(true);
  }, []);

  const update = useCallback(
    (updates: Partial<Omit<ConsentState, "essential" | "decidedAt">>) => {
      setConsent({
        analytics: consent.analytics,
        marketing: consent.marketing,
        preferences: consent.preferences,
        ...updates,
      });
      setConsentState(getConsent());
      setDecided(true);
    },
    [consent]
  );

  return { consent, decided, accept, reject, update };
}

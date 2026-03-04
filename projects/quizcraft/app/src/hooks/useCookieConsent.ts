import { useState, useCallback } from "react";
import {
  getConsent,
  setConsent,
  clearConsent,
  type ConsentState,
} from "@/lib/consent";

export function useCookieConsent() {
  const [consent, setConsentState] = useState<ConsentState | null>(
    () => getConsent(),
  );

  const updateConsent = useCallback((functional: boolean, analytics: boolean) => {
    setConsent({ functional, analytics });
    setConsentState(getConsent());
  }, []);

  const revokeConsent = useCallback(() => {
    clearConsent();
    setConsentState(null);
  }, []);

  return {
    consent,
    hasConsented: consent !== null,
    hasAnalytics: consent?.analytics ?? false,
    hasFunctional: consent?.functional ?? false,
    updateConsent,
    revokeConsent,
  };
}

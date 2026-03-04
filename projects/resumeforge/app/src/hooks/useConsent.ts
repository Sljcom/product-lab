"use client";

import { useState, useCallback, useEffect } from "react";
import { getConsent, setConsent, hasRespondedToConsent, type ConsentState } from "@/lib/consent";

export function useConsent() {
  const [consent, setConsentState] = useState<ConsentState | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const existing = getConsent();
    setConsentState(existing);
    setShowBanner(!hasRespondedToConsent());
  }, []);

  const acceptAll = useCallback(() => {
    setConsent({ functional: true, analytics: true, marketing: true });
    setConsentState(getConsent());
    setShowBanner(false);
  }, []);

  const rejectAll = useCallback(() => {
    setConsent({ functional: false, analytics: false, marketing: false });
    setConsentState(getConsent());
    setShowBanner(false);
  }, []);

  const customize = useCallback(
    (prefs: { functional: boolean; analytics: boolean; marketing: boolean }) => {
      setConsent(prefs);
      setConsentState(getConsent());
      setShowBanner(false);
    },
    []
  );

  return {
    consent,
    showBanner,
    acceptAll,
    rejectAll,
    customize,
    reopenBanner: () => setShowBanner(true),
  };
}

import { useState, useCallback } from "react";
import { getConsent, setConsent, hasConsented, type ConsentState } from "@/lib/consent";

export function useConsent() {
  const [consent, setConsentState] = useState<ConsentState | null>(getConsent);
  const [showBanner, setShowBanner] = useState(!hasConsented());

  const acceptAll = useCallback(() => {
    setConsent({ analytics: true, marketing: true });
    setConsentState(getConsent());
    setShowBanner(false);
  }, []);

  const rejectAll = useCallback(() => {
    setConsent({ analytics: false, marketing: false });
    setConsentState(getConsent());
    setShowBanner(false);
  }, []);

  const updateConsent = useCallback(
    (updates: { analytics?: boolean; marketing?: boolean }) => {
      const current = getConsent();
      setConsent({
        analytics: updates.analytics ?? current?.analytics ?? false,
        marketing: updates.marketing ?? current?.marketing ?? false,
      });
      setConsentState(getConsent());
    },
    [],
  );

  return { consent, showBanner, acceptAll, rejectAll, updateConsent, setShowBanner };
}

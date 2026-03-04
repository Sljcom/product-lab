import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";

const CONSENT_KEY = "plottwist-cookie-consent";

interface ConsentState {
  essential: true;
  analytics: boolean;
  timestamp: string;
}

function getConsent(): ConsentState | null {
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) return null;
    const parsed: unknown = JSON.parse(stored);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "essential" in parsed &&
      "analytics" in parsed &&
      "timestamp" in parsed
    ) {
      return parsed as ConsentState;
    }
    return null;
  } catch {
    return null;
  }
}

function setConsent(analytics: boolean) {
  const state: ConsentState = {
    essential: true,
    analytics,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function resetCookieConsent() {
  localStorage.removeItem(CONSENT_KEY);
  window.dispatchEvent(new CustomEvent("cookie-consent-reset"));
}

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  const checkConsent = useCallback(() => {
    const consent = getConsent();
    if (!consent) {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    checkConsent();

    const handleReset = () => setVisible(true);
    window.addEventListener("cookie-consent-reset", handleReset);
    return () => window.removeEventListener("cookie-consent-reset", handleReset);
  }, [checkConsent]);

  const handleAccept = () => {
    setConsent(true);
    setVisible(false);
  };

  const handleReject = () => {
    setConsent(false);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 inset-x-0 z-50 border-t border-slate-soft bg-charcoal/95 backdrop-blur-sm p-4"
        >
          <div className="mx-auto max-w-4xl flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-lavender">
              We use essential cookies for the game to work. No tracking without your permission.
            </p>
            <div className="flex gap-2 shrink-0">
              <Button variant="secondary" size="sm" onClick={handleReject}>
                Reject All
              </Button>
              <Button variant="primary" size="sm" onClick={handleAccept}>
                Accept All
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CookieConsent;

import { useState, useEffect } from "react";
import { Shield, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CONSENT_KEY = "cashpulse-cookie-consent";

interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

function getConsent(): ConsentState | null {
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as ConsentState;
  } catch {
    localStorage.removeItem(CONSENT_KEY);
    return null;
  }
}

function setConsent(functional: boolean, analytics: boolean): void {
  const state: ConsentState = {
    essential: true,
    functional,
    analytics,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getConsent();
    if (!existing) setVisible(true);

    const handler = () => {
      setVisible(true);
    };
    window.addEventListener("reopen-cookie-consent", handler);
    return () => window.removeEventListener("reopen-cookie-consent", handler);
  }, []);

  function handleAccept() {
    setConsent(true, true);
    setVisible(false);
  }

  function handleReject() {
    setConsent(false, false);
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface p-4 shadow-lg"
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Shield className="mt-0.5 size-5 shrink-0 text-primary-600" />
              <p className="text-sm text-text-secondary">
                CashPulse stores data locally on your device. We use essential cookies for app
                functionality. No tracking unless you consent.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={handleReject}
                className="rounded-[var(--radius-button)] border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-hover"
              >
                Reject All
              </button>
              <button
                onClick={handleAccept}
                className="rounded-[var(--radius-button)] bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
              >
                Accept All
              </button>
              <button
                onClick={handleReject}
                className="p-1 text-text-muted hover:text-text-secondary"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function reopenCookieConsent() {
  window.dispatchEvent(new Event("reopen-cookie-consent"));
}

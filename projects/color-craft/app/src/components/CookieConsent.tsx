import { useState, useEffect } from "react";
import { X } from "lucide-react";

const CONSENT_KEY = "cookie-consent";

interface ConsentState {
  essential: true;
  analytics: boolean;
  timestamp: string;
}

function getConsent(): ConsentState | null {
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    localStorage.removeItem(CONSENT_KEY);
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

export function reopenCookieConsent() {
  window.dispatchEvent(new CustomEvent("reopen-cookie-consent"));
}

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) {
      setVisible(true);
    }

    const handleReopen = () => setVisible(true);
    window.addEventListener("reopen-cookie-consent", handleReopen);
    return () => window.removeEventListener("reopen-cookie-consent", handleReopen);
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    setConsent(true);
    setVisible(false);
  };

  const handleReject = () => {
    setConsent(false);
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-secondary">
          We use cookies to improve your experience. You can accept or reject
          non-essential cookies.
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReject}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated"
          >
            Reject
          </button>
          <button
            onClick={handleAccept}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Accept
          </button>
          <button
            onClick={handleReject}
            className="ml-1 rounded-lg p-1 text-text-muted hover:text-text-secondary"
            aria-label="Close"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;

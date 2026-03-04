import { useState, useEffect } from "react";
import { Shield } from "lucide-react";

interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

const CONSENT_KEY = "polybeat-consent";

function getConsent(): ConsentState | null {
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

function setConsent(consent: Pick<ConsentState, "functional" | "analytics">): void {
  const state: ConsentState = {
    essential: true,
    ...consent,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  function handleAccept() {
    setConsent({ functional: true, analytics: true });
    setVisible(false);
  }

  function handleReject() {
    setConsent({ functional: false, analytics: false });
    setVisible(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface p-4 shadow-2xl">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Shield className="mt-0.5 size-5 shrink-0 text-cyan-beat" />
          <p className="text-sm text-text-secondary">
            We use essential cookies for game functionality.
            Optional cookies help us improve PolyBeat.
            <a href="/privacy" className="ml-1 text-cyan-beat hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={handleReject}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-light hover:text-text-primary"
          >
            Reject All
          </button>
          <button
            onClick={handleAccept}
            className="rounded-lg bg-cyan-beat px-4 py-2 text-sm font-medium text-void transition-colors hover:bg-cyan-beat/90"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}

/** Check if a consent category is granted */
export function hasConsent(category: "functional" | "analytics"): boolean {
  const consent = getConsent();
  if (!consent) return false;
  return consent[category] === true;
}

/** Clear consent (for settings page) */
export function clearConsent(): void {
  localStorage.removeItem(CONSENT_KEY);
}

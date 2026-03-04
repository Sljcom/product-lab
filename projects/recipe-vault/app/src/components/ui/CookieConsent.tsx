import { useState, useEffect } from 'react';

const CONSENT_KEY = 'cookie-consent';

interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

function getConsent(): ConsentState | null {
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

function setConsent(functional: boolean, analytics: boolean) {
  const state: ConsentState = {
    essential: true,
    functional,
    analytics,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function hasConsent(category: keyof ConsentState): boolean {
  const consent = getConsent();
  if (!consent) return false;
  return consent[category] === true;
}

export function clearConsent() {
  localStorage.removeItem(CONSENT_KEY);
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
    setConsent(true, true);
    setVisible(false);
  }

  function handleReject() {
    setConsent(false, false);
    setVisible(false);
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-brand-surface border-t border-brand-border p-4 shadow-lg md:bottom-4 md:left-4 md:right-auto md:max-w-md md:rounded-xl md:border">
      <p className="text-sm text-brand-text-secondary mb-3">
        We use cookies for essential functionality only. No tracking or analytics cookies are set without your consent.
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleReject}
          className="flex-1 px-4 py-2 rounded-lg text-sm font-medium border border-brand-border text-brand-text hover:bg-brand-elevated transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2"
        >
          Reject All
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="flex-1 px-4 py-2 rounded-lg text-sm font-medium bg-brand-accent text-white hover:bg-brand-accent-hover transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}

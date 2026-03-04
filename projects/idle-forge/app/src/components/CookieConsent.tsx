import { useState, useEffect } from "react";
import { Button } from "./ui/Button";

const CONSENT_KEY = "idleforge_cookie_consent";

interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      setVisible(true);
    }
  }, []);

  function saveConsent(analytics: boolean) {
    const consent: ConsentState = {
      essential: true,
      functional: true,
      analytics,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ash/50 bg-steel p-4 shadow-xl">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-smoke">
          IdleForge saves your game progress locally. No tracking cookies are used.
          You can accept all cookies or reject non-essential ones.
        </p>
        <div className="flex shrink-0 gap-2">
          <Button variant="secondary" size="sm" onClick={() => saveConsent(false)}>
            Essential Only
          </Button>
          <Button variant="primary" size="sm" onClick={() => saveConsent(true)}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}

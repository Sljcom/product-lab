"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "./ui/Button";

interface ConsentState {
  essential: true;
  functional: boolean;
  analytics: boolean;
  timestamp: string;
}

const CONSENT_KEY = "shipsafe-cookie-consent";

function getStoredConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

function storeConsent(consent: Omit<ConsentState, "essential" | "timestamp">) {
  const state: ConsentState = {
    essential: true,
    ...consent,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function CookieConsent() {
  const [visible, setVisible] = useState(() => {
    const consent = getStoredConsent();
    return !consent;
  });

  function handleAcceptAll() {
    storeConsent({ functional: true, analytics: true });
    setVisible(false);
  }

  function handleRejectAll() {
    storeConsent({ functional: false, analytics: false });
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-600">
          We use cookies to improve your experience. You can accept all or
          reject non-essential cookies.{" "}
          <a href="/privacy" className="text-indigo underline hover:text-indigo-dark">
            Learn more
          </a>
        </p>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleRejectAll}>
            Reject All
          </Button>
          <Button size="sm" onClick={handleAcceptAll}>
            Accept All
          </Button>
          <button
            onClick={handleRejectAll}
            className="ml-1 rounded-lg p-1 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function hasConsent(category: keyof ConsentState): boolean {
  const consent = getStoredConsent();
  if (!consent) return false;
  return consent[category] === true;
}

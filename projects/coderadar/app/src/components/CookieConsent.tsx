"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils/cn";
import Button from "@/components/ui/Button";

const CONSENT_KEY = "coderadar-cookie-consent";

interface ConsentState {
  essential: true;
  analytics: boolean;
  timestamp: string;
}

function getConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(CONSENT_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

function setConsent(analytics: boolean): void {
  const state: ConsentState = {
    essential: true,
    analytics,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
}

export function hasAnalyticsConsent(): boolean {
  const consent = getConsent();
  return consent?.analytics === true;
}

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  function handleAccept() {
    setConsent(true);
    setVisible(false);
  }

  function handleReject() {
    setConsent(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t border-surface-border bg-surface-card p-4 shadow-xl shadow-black/20",
        "lg:bottom-4 lg:left-auto lg:right-4 lg:max-w-md lg:rounded-xl lg:border",
      )}
    >
      <p className="text-sm text-text-secondary">
        We use essential cookies to keep the app working and optional analytics
        cookies to improve your experience. You can accept or reject
        non-essential cookies.
      </p>
      <div className="mt-3 flex gap-2">
        <Button variant="secondary" size="sm" onClick={handleReject}>
          Reject All
        </Button>
        <Button variant="primary" size="sm" onClick={handleAccept}>
          Accept All
        </Button>
      </div>
      <p className="mt-2 text-xs text-text-muted">
        See our{" "}
        <a href="/privacy" className="underline hover:text-text-secondary">
          Privacy Policy
        </a>{" "}
        for details.
      </p>
    </div>
  );
}

export default CookieConsent;

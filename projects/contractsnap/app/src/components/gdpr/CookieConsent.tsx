"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";
import Button from "@/components/ui/Button";

const CONSENT_KEY = "contractsnap-cookie-consent";

interface ConsentState {
  essential: true;
  functional: boolean;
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

function setConsent(state: Omit<ConsentState, "essential" | "timestamp">) {
  const consent: ConsentState = {
    essential: true,
    ...state,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
}

export function hasConsent(category: keyof ConsentState): boolean {
  const consent = getConsent();
  if (!consent) return false;
  return consent[category] === true;
}

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    setConsent({ functional: true, analytics: true });
    setVisible(false);
  };

  const handleRejectAll = () => {
    setConsent({ functional: false, analytics: false });
    setVisible(false);
  };

  const handleEssentialOnly = () => {
    setConsent({ functional: false, analytics: false });
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[90] p-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-5">
        <div className="flex items-start gap-3">
          <div className="shrink-0 mt-0.5">
            <ShieldCheck className="h-5 w-5 text-teal-600" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-slate-900">
              Cookie Preferences
            </h3>
            <p className="mt-1 text-sm text-slate-500 leading-relaxed">
              We use essential cookies to make ContractSnap work. We&apos;d also like
              to use analytics cookies to improve our service.{" "}
              <a href="/privacy" className="text-teal-600 hover:underline">
                Privacy Policy
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <Button size="sm" onClick={handleAcceptAll}>
                Accept All
              </Button>
              <Button size="sm" variant="secondary" onClick={handleRejectAll}>
                Reject All
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleEssentialOnly}
              >
                Essential Only
              </Button>
            </div>
          </div>
          <button
            onClick={handleEssentialOnly}
            className="shrink-0 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;

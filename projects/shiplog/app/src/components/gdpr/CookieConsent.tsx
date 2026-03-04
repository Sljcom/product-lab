"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const CONSENT_KEY = "shiplog-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  function handleAccept() {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ essential: true, analytics: true, timestamp: new Date().toISOString() })
    );
    setVisible(false);
  }

  function handleReject() {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ essential: true, analytics: false, timestamp: new Date().toISOString() })
    );
    setVisible(false);
  }

  function handleClose() {
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg rounded-lg border border-slate-200 bg-white p-4 shadow-lg transition-transform dark:border-slate-700 dark:bg-surface-800">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-900 dark:text-white">
            Cookie Preferences
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            ShipLog uses essential cookies for authentication. We optionally use analytics to
            improve the product.{" "}
            <a
              href="/privacy"
              className="underline hover:text-slate-700 dark:hover:text-slate-200"
            >
              Privacy Policy
            </a>
          </p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" onClick={handleAccept}>
              Accept All
            </Button>
            <Button variant="secondary" size="sm" onClick={handleReject}>
              Essential Only
            </Button>
          </div>
        </div>
        <button
          onClick={handleClose}
          className="rounded-md p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          aria-label="Close"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

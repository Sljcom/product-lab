"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./Button";

const CONSENT_KEY = "shiplog-cookie-consent";

type ConsentState = "accepted" | "rejected" | null;

export function CookieConsent() {
  const [consent, setConsent] = useState<ConsentState>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      setVisible(true);
    } else {
      setConsent(stored as ConsentState);
    }
  }, []);

  function handleAccept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    localStorage.setItem("shiplog-consent-date", new Date().toISOString());
    setConsent("accepted");
    setVisible(false);
  }

  function handleReject() {
    localStorage.setItem(CONSENT_KEY, "rejected");
    localStorage.setItem("shiplog-consent-date", new Date().toISOString());
    setConsent("rejected");
    setVisible(false);
  }

  // Expose consent state for analytics loading
  if (typeof window !== "undefined") {
    (window as unknown as Record<string, unknown>).__shiplogConsent = consent;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-surface-800"
        >
          <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              We use essential cookies for authentication only. No tracking
              cookies are used without your consent.{" "}
              <a
                href="/privacy"
                className="underline hover:text-brand-500"
              >
                Privacy Policy
              </a>
            </p>
            <div className="flex shrink-0 gap-2">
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

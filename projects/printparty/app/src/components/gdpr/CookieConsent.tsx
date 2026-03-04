"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const CONSENT_KEY = "pp-cookie-consent";

interface ConsentState {
  analytics: boolean;
  timestamp: string;
}

function getStoredConsent(): ConsentState | null {
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}

function storeConsent(analytics: boolean): void {
  try {
    const state: ConsentState = {
      analytics,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
  } catch {
    // localStorage unavailable
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    storeConsent(true);
    setVisible(false);
  };

  const handleReject = () => {
    storeConsent(false);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-0 inset-x-0 z-50 bg-brand-charcoal text-white p-4 shadow-2xl"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <p className="text-sm font-sans text-stone-300 leading-relaxed">
                We use cookies to improve your experience. By using PrintParty, you agree to our{" "}
                <Link href="/privacy" className="text-brand-coral hover:underline">
                  Privacy Policy
                </Link>
                . You can choose to accept or reject non-essential cookies.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReject}
                className="border-stone-500 text-stone-300 hover:bg-stone-700 hover:border-stone-400"
              >
                Reject Non-Essential
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleAccept}
              >
                Accept All
              </Button>
              <button
                onClick={handleReject}
                aria-label="Close cookie banner"
                className="text-stone-400 hover:text-white transition-colors ml-1"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

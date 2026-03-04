"use client";
import { useState, useEffect } from "react";
import { Button } from "./Button";
import { Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CONSENT_KEY = "gigledger_cookie_consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = localStorage.getItem(CONSENT_KEY);
    if (!existing) {
      setTimeout(() => setVisible(true), 1000);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: true, date: new Date().toISOString() }));
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: false, date: new Date().toISOString() }));
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-50"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="bg-white rounded-2xl shadow-card-hover border border-gray-200 p-5">
            <div className="flex items-start gap-3 mb-3">
              <Shield size={20} className="text-sage shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900">Cookie preferences</p>
                <p className="text-xs text-gray-500 mt-1">
                  We use essential cookies for authentication and optional analytics cookies to improve the product.
                  You can reject analytics cookies and still use GigLedger fully.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={reject} className="flex-1">
                Reject optional
              </Button>
              <Button variant="primary" size="sm" onClick={accept} className="flex-1">
                Accept all
              </Button>
            </div>
            <p className="text-xs text-gray-400 text-center mt-3">
              <a href="/privacy" className="underline hover:text-gray-600">Privacy policy</a>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useConsent(): { analyticsAllowed: boolean } {
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as { accepted: boolean };
        setAnalyticsAllowed(parsed.accepted);
      } catch {
        setAnalyticsAllowed(false);
      }
    }
  }, []);

  return { analyticsAllowed };
}

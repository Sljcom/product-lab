'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const CONSENT_KEY = 'quitbuddy_cookie_consent';

export type ConsentState = 'accepted' | 'rejected' | null;

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      setShow(true);
    }
  }, []);

  function handleAccept() {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ state: 'accepted', at: new Date().toISOString() })
    );
    setShow(false);
  }

  function handleReject() {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ state: 'rejected', at: new Date().toISOString() })
    );
    setShow(false);
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          role="dialog"
          aria-label="Cookie consent"
          className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-sm"
        >
          <div className="bg-white rounded-2xl border border-[#E8E4DE] shadow-xl p-4">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#2D3142] mb-1">
                  We care about your privacy
                </p>
                <p className="text-xs text-[#7A7F88] leading-relaxed">
                  We use Plausible Analytics (privacy-first, cookieless by default).
                  No tracking without your consent.{' '}
                  <a
                    href="/privacy"
                    className="text-[#4A7C59] underline underline-offset-2"
                  >
                    Privacy Policy
                  </a>
                </p>
              </div>
              <button
                onClick={handleReject}
                className="text-[#7A7F88] hover:text-[#2D3142] p-1 transition-colors"
                aria-label="Reject and close"
              >
                <X size={16} />
              </button>
            </div>
            <div className="flex gap-2 mt-3">
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={handleReject}
              >
                Reject
              </Button>
              <Button
                variant="primary"
                size="sm"
                fullWidth
                onClick={handleAccept}
              >
                Accept
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

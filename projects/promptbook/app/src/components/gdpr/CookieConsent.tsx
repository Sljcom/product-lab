import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

const CONSENT_KEY = 'pb_cookie_consent';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      // Small delay so it doesn't flash on first paint
      const t = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(t);
    }
  }, []);

  function accept() {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ given: true, ts: Date.now() }));
    setVisible(false);
    // Analytics would be initialized here if we had any
  }

  function reject() {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ given: false, ts: Date.now() }));
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-pb-border bg-pb-surface shadow-2xl"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-4">
            <p className="text-sm text-pb-body text-center sm:text-left">
              We use essential cookies only. We do not track you without consent.{' '}
              <Link to="/privacy" className="text-pb-violet-light hover:underline">
                Learn more
              </Link>
            </p>
            <div className="flex gap-2 shrink-0">
              <Button variant="outline" size="sm" onClick={reject}>
                Reject non-essential
              </Button>
              <Button variant="primary" size="sm" onClick={accept}>
                Accept all
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

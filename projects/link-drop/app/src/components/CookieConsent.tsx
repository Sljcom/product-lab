import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { getConsent, setConsent } from "@/lib/consent";
import { Button } from "@/components/Button";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) setVisible(true);
  }, []);

  function handleAccept() {
    setConsent({ functional: true, analytics: true, marketing: false });
    setVisible(false);
  }

  function handleReject() {
    setConsent({ functional: false, analytics: false, marketing: false });
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface p-4 shadow-modal"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-text-secondary">
              We use cookies to improve your experience.{" "}
              <Link
                to="/privacy"
                className="font-medium text-primary-500 underline"
              >
                Learn more
              </Link>
            </p>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={handleReject}>
                Reject All
              </Button>
              <Button size="sm" onClick={handleAccept}>
                Accept All
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

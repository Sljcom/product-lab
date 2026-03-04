import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, X } from "lucide-react";
import { getConsent, setConsent } from "@/lib/consent";
import { Link } from "react-router-dom";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  const handleAccept = () => {
    setConsent({ functional: true, analytics: true, marketing: false });
    setVisible(false);
  };

  const handleReject = () => {
    setConsent({ functional: false, analytics: false, marketing: false });
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-surface p-4 shadow-2xl lg:bottom-4 lg:left-auto lg:right-4 lg:w-96 lg:rounded-card lg:border"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-amber" strokeWidth={1.5} />
            <div className="flex-1">
              <p className="text-sm text-ash leading-relaxed">
                We use cookies to improve your experience.{" "}
                <Link to="/privacy" className="text-amber hover:underline">
                  Privacy Policy
                </Link>
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={handleReject}
                  className="rounded-button border border-border px-4 py-1.5 text-sm font-medium text-ash hover:text-ivory hover:border-ash/40 transition-colors"
                >
                  Reject
                </button>
                <button
                  onClick={handleAccept}
                  className="rounded-button bg-amber px-4 py-1.5 text-sm font-medium text-bg hover:bg-amber-light transition-colors"
                >
                  Accept
                </button>
              </div>
            </div>
            <button onClick={handleReject} className="text-graphite hover:text-ivory transition-colors" aria-label="Dismiss">
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

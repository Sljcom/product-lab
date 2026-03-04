"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getConsent, acceptAllConsent, rejectAllConsent } from "@/lib/consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (!consent) {
      setVisible(true);
    }
  }, []);

  function handleAccept() {
    acceptAllConsent();
    setVisible(false);
  }

  function handleReject() {
    rejectAllConsent();
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-0 inset-x-0 z-50 bg-white border-t border-gray-200 shadow-lg"
        >
          <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-start gap-3 flex-1">
              <Shield className="h-5 w-5 text-indigo-600 mt-0.5 shrink-0" aria-hidden="true" />
              <p className="text-sm text-gray-600">
                We use only essential cookies for authentication. No tracking, no analytics
                without your permission.{" "}
                <a href="/privacy" className="text-indigo-600 hover:underline">
                  Privacy Policy
                </a>
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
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

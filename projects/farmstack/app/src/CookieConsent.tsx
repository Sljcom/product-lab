import { motion, AnimatePresence } from "framer-motion";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useGameStore } from "@/lib/gameStore";

export function CookieConsent() {
  const { consentGiven, setConsent } = useGameStore();

  return (
    <AnimatePresence>
      {consentGiven === null && (
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-lg"
        >
          <div className="rounded-2xl border border-soil-200 bg-cream shadow-xl p-4">
            <div className="flex items-start gap-3">
              <Cookie className="size-5 text-harvest-500 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-soil-700 mb-1" style={{ fontFamily: "Nunito, sans-serif" }}>
                  We use cookies
                </p>
                <p className="text-xs text-soil-500 leading-relaxed">
                  FarmStack uses essential cookies to save your farm progress locally.
                  No tracking, no ads, no third-party data. We only store what your farm needs.
                </p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setConsent(false)}
                className="flex-1"
              >
                Reject optional
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setConsent(true)}
                className="flex-1"
              >
                Accept all
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

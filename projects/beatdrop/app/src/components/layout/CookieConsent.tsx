import { motion, AnimatePresence } from "framer-motion";
import { Shield } from "lucide-react";
import Button from "@/components/ui/Button";
import { useConsent } from "@/hooks/use-consent";

function CookieConsent() {
  const { showBanner, acceptAll, rejectAll } = useConsent();

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-md"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <div className="bg-bg-surface border border-border rounded-[var(--radius-lg)] shadow-card p-5">
            <div className="flex items-start gap-3">
              <Shield className="size-5 text-violet mt-0.5 shrink-0" />
              <div>
                <h3 className="font-heading text-sm font-semibold text-text-bright">
                  Cookie Preferences
                </h3>
                <p className="mt-1 text-xs text-text-muted leading-relaxed">
                  We use essential cookies to make BeatDrop work. We&apos;d also
                  like to use analytics cookies to improve your experience.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <Button size="sm" onClick={acceptAll}>
                    Accept All
                  </Button>
                  <Button size="sm" variant="secondary" onClick={rejectAll}>
                    Reject All
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CookieConsent;

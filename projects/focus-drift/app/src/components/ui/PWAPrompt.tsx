import { AnimatePresence, motion } from "framer-motion";
import { Download, RefreshCw, X } from "lucide-react";
import { usePWA } from "@/hooks/usePWA";

function PWAPrompt() {
  const { canInstall, needsUpdate, install, dismissInstall, updateApp, dismissUpdate } =
    usePWA();

  return (
    <AnimatePresence>
      {needsUpdate && (
        <motion.div
          key="update"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-sm rounded-xl border border-border bg-surface p-4 shadow-lg dark:border-[#2E2E36] dark:bg-[#1E1E24]"
        >
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 dark:bg-[#2DD4A8]/10">
              <RefreshCw className="size-5 text-primary dark:text-[#2DD4A8]" />
            </div>
            <div className="flex-1">
              <p className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
                Update available
              </p>
              <p className="mt-0.5 text-xs text-text-secondary dark:text-[#9CA3AF]">
                A new version of FocusDrift is ready.
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={updateApp}
                  className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
                >
                  Refresh now
                </button>
                <button
                  onClick={dismissUpdate}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-text-secondary transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
                >
                  Later
                </button>
              </div>
            </div>
            <button
              onClick={dismissUpdate}
              className="shrink-0 text-text-muted transition-colors hover:text-text-secondary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
              aria-label="Dismiss update notification"
            >
              <X className="size-4" />
            </button>
          </div>
        </motion.div>
      )}

      {canInstall && !needsUpdate && (
        <motion.div
          key="install"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-sm rounded-xl border border-border bg-surface p-4 shadow-lg dark:border-[#2E2E36] dark:bg-[#1E1E24]"
        >
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 dark:bg-[#2DD4A8]/10">
              <Download className="size-5 text-primary dark:text-[#2DD4A8]" />
            </div>
            <div className="flex-1">
              <p className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
                Install FocusDrift
              </p>
              <p className="mt-0.5 text-xs text-text-secondary dark:text-[#9CA3AF]">
                Add to your home screen for offline access.
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={install}
                  className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
                >
                  Install
                </button>
                <button
                  onClick={dismissInstall}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-text-secondary transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
                >
                  Not now
                </button>
              </div>
            </div>
            <button
              onClick={dismissInstall}
              className="shrink-0 text-text-muted transition-colors hover:text-text-secondary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
              aria-label="Dismiss install prompt"
            >
              <X className="size-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PWAPrompt;

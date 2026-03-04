"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Info, X } from "lucide-react";
import clsx from "clsx";
import { useToast } from "@/lib/useToast";

const VARIANT_STYLES = {
  success: {
    bg: "bg-green-50 border-green-200 dark:bg-green-950/80 dark:border-green-800",
    text: "text-green-800 dark:text-green-200",
    icon: CheckCircle,
    iconColor: "text-green-500 dark:text-green-400",
  },
  error: {
    bg: "bg-red-50 border-red-200 dark:bg-red-950/80 dark:border-red-800",
    text: "text-red-800 dark:text-red-200",
    icon: XCircle,
    iconColor: "text-red-500 dark:text-red-400",
  },
  info: {
    bg: "bg-brand-50 border-brand-200 dark:bg-brand-950/80 dark:border-brand-800",
    text: "text-brand-800 dark:text-brand-200",
    icon: Info,
    iconColor: "text-brand-500 dark:text-brand-400",
  },
} as const;

export function ToastContainer() {
  const toasts = useToast((s) => s.toasts);
  const removeToast = useToast((s) => s.removeToast);

  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col-reverse gap-2 sm:bottom-6 sm:right-6"
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => {
          const style = VARIANT_STYLES[t.variant];
          const Icon = style.icon;

          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={clsx(
                "pointer-events-auto flex items-center gap-2.5 rounded-lg border px-4 py-3 shadow-lg backdrop-blur-sm",
                style.bg
              )}
              role="status"
            >
              <Icon className={clsx("h-4.5 w-4.5 shrink-0", style.iconColor)} />
              <p className={clsx("text-sm font-medium", style.text)}>{t.message}</p>
              <button
                onClick={() => removeToast(t.id)}
                className={clsx(
                  "ml-2 shrink-0 rounded p-0.5 transition-colors hover:bg-black/5",
                  style.text
                )}
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

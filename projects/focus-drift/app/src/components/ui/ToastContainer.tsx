import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Info, AlertTriangle } from "lucide-react";
import clsx from "clsx";
import { useToastStore, type ToastVariant } from "@/stores/toastStore";

const VARIANT_STYLES: Record<ToastVariant, { bg: string; icon: typeof Check; iconColor: string }> = {
  success: {
    bg: "border-success/30 bg-success/5 dark:border-[#5DDBA8]/30 dark:bg-[#5DDBA8]/5",
    icon: Check,
    iconColor: "text-success dark:text-[#5DDBA8]",
  },
  info: {
    bg: "border-primary/30 bg-primary/5 dark:border-[#2DD4A8]/30 dark:bg-[#2DD4A8]/5",
    icon: Info,
    iconColor: "text-primary dark:text-[#2DD4A8]",
  },
  warning: {
    bg: "border-secondary/30 bg-secondary/5 dark:border-[#F0C75E]/30 dark:bg-[#F0C75E]/5",
    icon: AlertTriangle,
    iconColor: "text-secondary dark:text-[#F0C75E]",
  },
};

function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);
  const removeToast = useToastStore((s) => s.removeToast);

  return (
    <div
      className="pointer-events-none fixed bottom-20 left-1/2 z-50 flex w-full max-w-sm -translate-x-1/2 flex-col items-center gap-2 px-4"
      aria-live="polite"
      aria-relevant="additions"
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
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={clsx(
                "pointer-events-auto flex w-full items-center gap-2.5 rounded-xl border px-4 py-3 shadow-lg backdrop-blur-md",
                style.bg
              )}
            >
              <Icon className={clsx("size-4 shrink-0", style.iconColor)} />
              <p className="flex-1 text-sm font-medium text-text-primary dark:text-[#EDEDEF]">
                {t.message}
              </p>
              <button
                onClick={() => removeToast(t.id)}
                className="shrink-0 rounded-full p-0.5 text-text-muted transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
                aria-label="Dismiss"
              >
                <X className="size-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export default ToastContainer;

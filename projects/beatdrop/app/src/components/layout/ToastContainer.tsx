import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, AlertTriangle, Info, XCircle } from "lucide-react";
import { useUiStore } from "@/stores/ui-store";
import type { Toast } from "@/types/common";

const ICONS: Record<Toast["type"], typeof CheckCircle> = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const COLORS: Record<Toast["type"], string> = {
  success: "text-success",
  error: "text-error",
  warning: "text-warning",
  info: "text-info",
};

function ToastContainer() {
  const { toasts, removeToast } = useUiStore();

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 w-80" role="status" aria-live="polite">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className="bg-bg-surface border border-border rounded-[var(--radius-md)] shadow-card p-3 flex items-start gap-2"
            >
              <Icon className={`size-4 mt-0.5 shrink-0 ${COLORS[toast.type]}`} />
              <p className="text-sm text-text-body flex-1">{toast.message}</p>
              <button
                onClick={() => removeToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-text-muted hover:text-text-body transition-colors"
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

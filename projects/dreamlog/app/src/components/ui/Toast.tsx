import { useEffect } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils/cn";

interface ToastData {
  id: string;
  message: string;
  variant: "success" | "error";
}

interface ToastItemProps {
  toast: ToastData;
  onDismiss: (id: string) => void;
  duration?: number;
}

function ToastItem({ toast, onDismiss, duration = 3500 }: ToastItemProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, duration);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss, duration]);

  const Icon = toast.variant === "success" ? CheckCircle2 : AlertCircle;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.95 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className={cn(
        "flex items-center gap-2.5 rounded-xl px-4 py-3 shadow-lg",
        "border text-sm font-medium",
        toast.variant === "success"
          ? "border-mint/20 bg-mint/10 text-mint"
          : "border-coral/20 bg-coral/10 text-coral"
      )}
    >
      <Icon className="size-5 shrink-0" />
      <span>{toast.message}</span>
    </motion.div>
  );
}

interface ToastContainerProps {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex flex-col items-center gap-2">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto">
            <ToastItem toast={toast} onDismiss={onDismiss} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export type { ToastData };

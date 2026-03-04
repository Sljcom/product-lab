import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, AlertCircle, Info } from "lucide-react";

export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastProps) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 60 }}
            className="flex items-center gap-2 rounded-xl px-4 py-3 shadow-lg border pointer-events-auto"
            style={{
              background: toast.type === "success" ? "#f0faf0" : toast.type === "error" ? "#fff0f0" : "#fff8e7",
              borderColor: toast.type === "success" ? "#87d189" : toast.type === "error" ? "#f8a0a0" : "#ffd54f",
            }}
          >
            {toast.type === "success" && <CheckCircle className="size-4 text-meadow-500 shrink-0" />}
            {toast.type === "error" && <AlertCircle className="size-4 text-red-500 shrink-0" />}
            {toast.type === "info" && <Info className="size-4 text-harvest-500 shrink-0" />}
            <span className="text-sm font-medium text-soil-700">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

let idCounter = 0;

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string, type: ToastType = "success") => {
    const id = String(++idCounter);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return { toasts, addToast };
}

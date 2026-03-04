"use client";

import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { useUIStore } from "@/stores/ui";
import { clsx } from "clsx";

export default function ToastContainer() {
  const { toasts, removeToast } = useUIStore();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="alert"
          className={clsx(
            "flex items-center gap-3 px-4 py-3 rounded-xl shadow-modal text-sm font-medium max-w-sm",
            {
              "bg-green-50 text-green-800 border border-green-200": toast.type === "success",
              "bg-red-50 text-red-800 border border-red-200": toast.type === "error",
              "bg-white text-warm-900 border border-warm-200": toast.type === "info",
            }
          )}
        >
          {toast.type === "success" && <CheckCircle size={16} className="shrink-0 text-success" />}
          {toast.type === "error" && <XCircle size={16} className="shrink-0 text-danger" />}
          {toast.type === "info" && <Info size={16} className="shrink-0 text-info" />}
          <span className="flex-1">{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-current opacity-60 hover:opacity-100 transition-opacity"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

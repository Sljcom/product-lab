import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X, CheckCircle, XCircle, Info } from "lucide-react";
import clsx from "clsx";
import { useAppStore } from "@/stores/app-store";

const TOAST_DURATION = 4000;

export function ToastContainer() {
  const toast = useAppStore((s) => s.toast);
  const clearToast = useAppStore((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      clearToast();
    }, TOAST_DURATION);

    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  if (!toast) return null;

  const Icon =
    toast.type === "success"
      ? CheckCircle
      : toast.type === "error"
        ? XCircle
        : Info;

  return createPortal(
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      <div
        className={clsx(
          "flex items-start gap-3 rounded-lg border px-4 py-3 shadow-lg",
          {
            "border-green-200 bg-green-50 text-green-800":
              toast.type === "success",
            "border-red-200 bg-red-50 text-red-800": toast.type === "error",
            "border-blue-200 bg-blue-50 text-blue-800": toast.type === "info",
          }
        )}
      >
        <Icon className="mt-0.5 size-5 shrink-0" />
        <p className="flex-1 text-sm font-medium">{toast.message}</p>
        <button
          type="button"
          onClick={clearToast}
          className="shrink-0 rounded p-0.5 opacity-60 transition-opacity hover:opacity-100"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>,
    document.body
  );
}

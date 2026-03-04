import { useEffect, useState } from "react";
import clsx from "clsx";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { setToastHandler, type ToastType } from "@/lib/toast";

interface ToastData {
  id: string;
  message: string;
  type: ToastType;
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    setToastHandler((message, type) => {
      const id = crypto.randomUUID();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    });
    return () => {
      setToastHandler(null);
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed right-4 top-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={clsx(
            "flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium shadow-lg",
            "animate-[slideIn_0.2s_ease-out]",
            {
              "bg-green-600 text-white": t.type === "success",
              "bg-red-600 text-white": t.type === "error",
              "bg-gray-800 text-white": t.type === "info",
            }
          )}
        >
          {t.type === "success" ? <CheckCircle className="size-4" /> : null}
          {t.type === "error" ? <AlertCircle className="size-4" /> : null}
          {t.type === "info" ? <Info className="size-4" /> : null}
          <span>{t.message}</span>
          <button
            onClick={() =>
              setToasts((prev) => prev.filter((toast) => toast.id !== t.id))
            }
            className="ml-2 rounded p-0.5 hover:bg-white/20"
            aria-label="Dismiss"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

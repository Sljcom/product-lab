"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
  duration?: number;
}

function Toast({ message, type = "info", onClose, duration = 5000 }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const Icon = type === "success" ? CheckCircle : type === "error" ? AlertCircle : Info;

  return (
    <div
      className={cn(
        "pointer-events-auto flex items-center gap-3 rounded-lg border px-4 py-3 shadow-lg transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        {
          "border-green-200 bg-green-50 text-green-800": type === "success",
          "border-red-200 bg-red-50 text-red-800": type === "error",
          "border-blue-200 bg-blue-50 text-blue-800": type === "info",
        }
      )}
      role="alert"
    >
      <Icon className="h-5 w-5 shrink-0" />
      <p className="text-sm">{message}</p>
      <button onClick={onClose} className="ml-auto shrink-0 rounded p-0.5 hover:bg-black/5" aria-label="Dismiss">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export default Toast;

// Simple imperative toast helper — dispatches a custom event
// that can be consumed by a ToastContainer in the root layout
export function toast(type: "success" | "error" | "info", message: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("nestcircle-toast", { detail: { type, message } })
    );
  }
}

interface ToastItem {
  id: number;
  type: "success" | "error" | "info";
  message: string;
}

let toastId = 0;

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    function handleToast(e: Event) {
      const event = e as CustomEvent<{ type: "success" | "error" | "info"; message: string }>;
      const id = ++toastId;
      setToasts((prev) => [...prev, { id, ...event.detail }]);
    }
    window.addEventListener("nestcircle-toast", handleToast);
    return () => window.removeEventListener("nestcircle-toast", handleToast);
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <Toast
          key={t.id}
          type={t.type}
          message={t.message}
          onClose={() => setToasts((prev) => prev.filter((p) => p.id !== t.id))}
        />
      ))}
    </div>
  );
}

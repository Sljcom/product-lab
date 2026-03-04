import { create } from "zustand";
import type { ToastMessage } from "@/components/ui/Toast";

interface UIState {
  toasts: ToastMessage[];
  addToast: (message: string, type?: ToastMessage["type"]) => void;
  dismissToast: (id: string) => void;
}

let toastCounter = 0;

export const useUIStore = create<UIState>((set) => ({
  toasts: [],

  addToast: (message, type = "info") => {
    const id = `toast-${++toastCounter}`;
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }],
    }));
  },

  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));

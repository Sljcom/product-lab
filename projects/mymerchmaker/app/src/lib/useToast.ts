"use client";

import { create } from "zustand";

type ToastVariant = "success" | "error" | "info";

interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
  duration: number;
  icon?: string;
}

interface ToastState {
  toasts: Toast[];
  addToast: (message: string, variant?: ToastVariant, duration?: number) => void;
  removeToast: (id: string) => void;
}

let counter = 0;

export const useToast = create<ToastState>()((set) => ({
  toasts: [],
  addToast: (message, variant = "success", duration = 3000) => {
    const id = `toast-${++counter}-${Date.now()}`;
    set((state) => ({
      toasts: [...state.toasts.slice(-4), { id, message, variant, duration }],
    }));

    // Auto-remove after duration
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, duration);
  },
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));

// Convenience helpers for use outside React components
export const toast = {
  success: (message: string, duration?: number) =>
    useToast.getState().addToast(message, "success", duration),
  error: (message: string, duration?: number) =>
    useToast.getState().addToast(message, "error", duration),
  info: (message: string, duration?: number) =>
    useToast.getState().addToast(message, "info", duration),
};

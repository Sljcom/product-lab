import { create } from "zustand";
import { nanoid } from "nanoid";
import type { Toast } from "@/types/common";

type ModalType =
  | "auth"
  | "save"
  | "export"
  | "create-room"
  | "beat-detail"
  | "upgrade"
  | "delete-account"
  | "submit-challenge"
  | null;

interface UiStore {
  activeModal: ModalType;
  modalData: Record<string, unknown>;
  sidebarOpen: boolean;
  toasts: Toast[];

  openModal: (modal: NonNullable<ModalType>, data?: Record<string, unknown>) => void;
  closeModal: () => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  addToast: (message: string, type: Toast["type"]) => void;
  removeToast: (id: string) => void;
}

export const useUiStore = create<UiStore>((set) => ({
  activeModal: null,
  modalData: {},
  sidebarOpen: false,
  toasts: [],

  openModal: (modal, data = {}) =>
    set({ activeModal: modal, modalData: data }),
  closeModal: () => set({ activeModal: null, modalData: {} }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  addToast: (message, type) => {
    const id = nanoid(8);
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, 4000);
  },

  removeToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

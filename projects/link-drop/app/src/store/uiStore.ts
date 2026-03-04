import { create } from "zustand";

type ViewMode = "grid" | "list";

interface UiState {
  sidebarOpen: boolean;
  viewMode: ViewMode;
  createDropModalOpen: boolean;
  saveLinkModalOpen: boolean;
  saveLinkTargetDropId: string | null;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setViewMode: (mode: ViewMode) => void;
  openCreateDropModal: () => void;
  closeCreateDropModal: () => void;
  openSaveLinkModal: (dropId?: string) => void;
  closeSaveLinkModal: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: false,
  viewMode: "grid",
  createDropModalOpen: false,
  saveLinkModalOpen: false,
  saveLinkTargetDropId: null,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setViewMode: (mode) => set({ viewMode: mode }),
  openCreateDropModal: () => set({ createDropModalOpen: true }),
  closeCreateDropModal: () => set({ createDropModalOpen: false }),
  openSaveLinkModal: (dropId) =>
    set({ saveLinkModalOpen: true, saveLinkTargetDropId: dropId ?? null }),
  closeSaveLinkModal: () =>
    set({ saveLinkModalOpen: false, saveLinkTargetDropId: null }),
}));

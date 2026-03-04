import { create } from 'zustand'

interface UIState {
  activeCircleId: string | null
  sidebarOpen: boolean
  activeModal: string | null
  setActiveCircleId: (id: string | null) => void
  setSidebarOpen: (open: boolean) => void
  openModal: (modal: string) => void
  closeModal: () => void
}

export const useUIStore = create<UIState>((set) => ({
  activeCircleId: null,
  sidebarOpen: false,
  activeModal: null,
  setActiveCircleId: (id) => set({ activeCircleId: id }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  openModal: (modal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null }),
}))

import { create } from 'zustand';
import type { AiModel } from '@/types/prompt.types';

interface UiState {
  // Sidebar
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;

  // Dark mode (always dark by default)
  isDark: boolean;
  toggleDark: () => void;

  // Search modal
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  // Active filters
  activeTagId: string | null;
  setActiveTagId: (id: string | null) => void;
  activeModel: AiModel | null;
  setActiveModel: (model: AiModel | null) => void;

  // Prompt modal
  promptModalOpen: boolean;
  editingPromptId: string | null;
  openPromptModal: (editId?: string) => void;
  closePromptModal: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  isDark: true,
  toggleDark: () => set((s) => ({ isDark: !s.isDark })),

  searchOpen: false,
  setSearchOpen: (searchOpen) => set({ searchOpen }),

  activeTagId: null,
  setActiveTagId: (activeTagId) => set({ activeTagId }),
  activeModel: null,
  setActiveModel: (activeModel) => set({ activeModel }),

  promptModalOpen: false,
  editingPromptId: null,
  openPromptModal: (editId) => set({ promptModalOpen: true, editingPromptId: editId ?? null }),
  closePromptModal: () => set({ promptModalOpen: false, editingPromptId: null }),
}));

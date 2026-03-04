import { create } from 'zustand';
import type { AiModel } from '@/types/prompt.types';

interface LibraryState {
  searchQuery: string;
  selectedTag: string | null;
  selectedModel: AiModel | null;
  isSearchOpen: boolean;
  setSearchQuery: (q: string) => void;
  setSelectedTag: (tag: string | null) => void;
  setSelectedModel: (model: AiModel | null) => void;
  openSearch: () => void;
  closeSearch: () => void;
}

export const useLibraryStore = create<LibraryState>((set) => ({
  searchQuery: '',
  selectedTag: null,
  selectedModel: null,
  isSearchOpen: false,
  setSearchQuery: (q) => set({ searchQuery: q }),
  setSelectedTag: (tag) => set({ selectedTag: tag }),
  setSelectedModel: (model) => set({ selectedModel: model }),
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
}));

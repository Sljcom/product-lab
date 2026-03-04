import { create } from "zustand";

interface UIStore {
  isAddTransactionOpen: boolean;
  editingTransactionId: number | null;
  selectedCategoryFilter: string | null;
  dateRangeFrom: string | null;
  dateRangeTo: string | null;
  searchQuery: string;
  openAddTransaction: () => void;
  closeAddTransaction: () => void;
  editTransaction: (id: number) => void;
  setCategoryFilter: (id: string | null) => void;
  setDateRange: (from: string | null, to: string | null) => void;
  setSearchQuery: (query: string) => void;
  resetFilters: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isAddTransactionOpen: false,
  editingTransactionId: null,
  selectedCategoryFilter: null,
  dateRangeFrom: null,
  dateRangeTo: null,
  searchQuery: "",
  openAddTransaction: () => set({ isAddTransactionOpen: true, editingTransactionId: null }),
  closeAddTransaction: () => set({ isAddTransactionOpen: false, editingTransactionId: null }),
  editTransaction: (id) => set({ isAddTransactionOpen: true, editingTransactionId: id }),
  setCategoryFilter: (id) => set({ selectedCategoryFilter: id }),
  setDateRange: (from, to) => set({ dateRangeFrom: from, dateRangeTo: to }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  resetFilters: () =>
    set({ selectedCategoryFilter: null, dateRangeFrom: null, dateRangeTo: null, searchQuery: "" }),
}));

import { create } from "zustand";
import type { Category } from "@/types/collection";

type ViewMode = "grid" | "list";
type SortBy = "name" | "value" | "date" | "category";
type SortDir = "asc" | "desc";

interface CollectionState {
  viewMode: ViewMode;
  selectedCategory: Category | "all";
  sortBy: SortBy;
  sortDir: SortDir;
  searchQuery: string;
  sidebarOpen: boolean;
  setViewMode: (mode: ViewMode) => void;
  setSelectedCategory: (category: Category | "all") => void;
  setSortBy: (by: SortBy) => void;
  toggleSortDir: () => void;
  setSearchQuery: (query: string) => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useCollectionStore = create<CollectionState>((set) => ({
  viewMode: "grid",
  selectedCategory: "all",
  sortBy: "date",
  sortDir: "desc",
  searchQuery: "",
  sidebarOpen: false,
  setViewMode: (viewMode) => set({ viewMode }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setSortBy: (sortBy) => set({ sortBy }),
  toggleSortDir: () => set((s) => ({ sortDir: s.sortDir === "asc" ? "desc" : "asc" })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
}));

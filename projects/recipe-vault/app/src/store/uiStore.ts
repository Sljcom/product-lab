import { create } from 'zustand';
import type { RecipeTag } from '../types/recipe';
import { getMonday } from '../lib/utils';

interface UIState {
  searchQuery: string;
  activeFilters: RecipeTag[];
  mealPlanWeek: string;
  setSearchQuery: (q: string) => void;
  toggleFilter: (tag: RecipeTag) => void;
  clearFilters: () => void;
  setMealPlanWeek: (date: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  searchQuery: '',
  activeFilters: [],
  mealPlanWeek: getMonday(new Date()),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  toggleFilter: (tag) =>
    set((state) => {
      const exists = state.activeFilters.includes(tag);
      return {
        activeFilters: exists
          ? state.activeFilters.filter((t) => t !== tag)
          : [...state.activeFilters, tag],
      };
    }),
  clearFilters: () => set({ activeFilters: [] }),
  setMealPlanWeek: (mealPlanWeek) => set({ mealPlanWeek }),
}));

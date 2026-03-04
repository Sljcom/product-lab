"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RecentlyViewedItem {
  productId: string;
  title: string;
  imageUrl: string;
  minPrice: number; // in cents
  viewedAt: number;
}

interface RecentlyViewedState {
  items: RecentlyViewedItem[];
  trackView: (product: Omit<RecentlyViewedItem, "viewedAt">) => void;
  getItems: (excludeProductId?: string) => RecentlyViewedItem[];
  clear: () => void;
}

const MAX_ITEMS = 12;

export const useRecentlyViewed = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      items: [],
      trackView: (product) =>
        set((state) => {
          const filtered = state.items.filter(
            (i) => i.productId !== product.productId
          );
          const newItem: RecentlyViewedItem = {
            ...product,
            viewedAt: Date.now(),
          };
          return {
            items: [newItem, ...filtered].slice(0, MAX_ITEMS),
          };
        }),
      getItems: (excludeProductId) => {
        const items = get().items;
        if (!excludeProductId) return items;
        return items.filter((i) => i.productId !== excludeProductId);
      },
      clear: () => set({ items: [] }),
    }),
    { name: "mmm-recently-viewed" }
  )
);

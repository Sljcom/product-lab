"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistItem {
  productId: string;
  addedAt: number;
}

interface WishlistState {
  items: WishlistItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  totalItems: () => number;
  clear: () => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (productId) =>
        set((state) => {
          if (state.items.some((i) => i.productId === productId)) return state;
          return { items: [...state.items, { productId, addedAt: Date.now() }] };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),
      toggleItem: (productId) => {
        const exists = get().items.some((i) => i.productId === productId);
        if (exists) {
          get().removeItem(productId);
        } else {
          get().addItem(productId);
        }
      },
      isWishlisted: (productId) => get().items.some((i) => i.productId === productId),
      totalItems: () => get().items.length,
      clear: () => set({ items: [] }),
    }),
    { name: "mmm-wishlist" }
  )
);

import { create } from "zustand";
import type { InventoryItem, ItemType } from "@/types/shop";
import { DEFAULT_PALETTE } from "@/lib/constants";

interface ShopState {
  inventory: InventoryItem[];
  equippedPaletteId: string | null;
  equippedFrameId: string | null;
  equippedTitleId: string | null;
  activePalette: readonly string[];
  setInventory: (items: InventoryItem[]) => void;
  equipItem: (itemId: string, type: ItemType) => void;
  unequipItem: (type: ItemType) => void;
  setActivePalette: (colors: readonly string[]) => void;
}

export const useShopStore = create<ShopState>((set) => ({
  inventory: [],
  equippedPaletteId: null,
  equippedFrameId: null,
  equippedTitleId: null,
  activePalette: DEFAULT_PALETTE,
  setInventory: (inventory) => set({ inventory }),
  equipItem: (itemId, type) => {
    if (type === "palette") set({ equippedPaletteId: itemId });
    else if (type === "frame") set({ equippedFrameId: itemId });
    else if (type === "title") set({ equippedTitleId: itemId });
  },
  unequipItem: (type) => {
    if (type === "palette") set({ equippedPaletteId: null, activePalette: DEFAULT_PALETTE });
    else if (type === "frame") set({ equippedFrameId: null });
    else if (type === "title") set({ equippedTitleId: null });
  },
  setActivePalette: (colors) => set({ activePalette: colors }),
}));

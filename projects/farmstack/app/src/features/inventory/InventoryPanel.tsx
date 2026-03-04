import { ShoppingBag } from "lucide-react";
import { CropIcon } from "@/components/illustrations/crops/CropIcon";
import { EmptyInventory } from "@/components/illustrations/EmptyInventory";
import { Button } from "@/components/ui/Button";
import { useGameStore } from "@/lib/gameStore";
import { CROPS, CROP_ORDER } from "@/lib/crops";
import { RECIPES, RECIPE_ORDER } from "@/lib/recipes";
import type { CropType, GoodType, ItemType } from "@/types/game";

interface InventoryRowProps {
  item: ItemType;
  name: string;
  qty: number;
  sellValue: number;
  icon: React.ReactNode;
  onSell: (item: ItemType, qty: number) => void;
}

function InventoryRow({ item, name, qty, sellValue, icon, onSell }: InventoryRowProps) {
  return (
    <div className="flex items-center gap-2 py-1.5">
      <div className="shrink-0">{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-soil-700 leading-tight" style={{ fontFamily: "Nunito, sans-serif" }}>
          {name}
        </p>
        <p className="text-xs text-soil-400 font-mono">{sellValue}c each</p>
      </div>
      <span className="font-mono font-bold text-sm text-soil-600 w-6 text-right">{qty}</span>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => onSell(item, qty)}
        disabled={qty === 0}
        className="shrink-0 text-xs px-2 py-1"
      >
        Sell all
      </Button>
    </div>
  );
}

export function InventoryPanel() {
  const { inventory, sellItem } = useGameStore();

  const hasCrops = CROP_ORDER.some((c) => (inventory[c] ?? 0) > 0);
  const hasGoods = RECIPE_ORDER.some((g) => (inventory[g] ?? 0) > 0);
  const hasAnything = hasCrops || hasGoods;

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <ShoppingBag className="size-5 text-soil-500" />
        <h3 className="font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>Barn</h3>
      </div>

      {!hasAnything ? (
        <EmptyInventory />
      ) : (
        <div className="divide-y divide-soil-100">
          {hasCrops && (
            <div className="pb-2">
              <p className="text-xs font-bold text-soil-400 uppercase tracking-wide mb-1">Crops</p>
              {CROP_ORDER.map((crop) => {
                const qty = inventory[crop] ?? 0;
                if (qty === 0) return null;
                return (
                  <InventoryRow
                    key={crop}
                    item={crop}
                    name={CROPS[crop].name}
                    qty={qty}
                    sellValue={CROPS[crop].harvestValue}
                    icon={<CropIcon crop={crop as CropType} size={24} />}
                    onSell={sellItem}
                  />
                );
              })}
            </div>
          )}

          {hasGoods && (
            <div className="pt-2">
              <p className="text-xs font-bold text-soil-400 uppercase tracking-wide mb-1">Crafted Goods</p>
              {RECIPE_ORDER.map((good) => {
                const qty = inventory[good] ?? 0;
                if (qty === 0) return null;
                return (
                  <InventoryRow
                    key={good}
                    item={good}
                    name={RECIPES[good].name}
                    qty={qty}
                    sellValue={RECIPES[good].sellValue}
                    icon={
                      <div className="size-6 rounded bg-harvest-100 flex items-center justify-center">
                        <span className="text-xs font-bold text-harvest-600">G</span>
                      </div>
                    }
                    onSell={sellItem}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Needed to avoid unused import lint error
const _gt: GoodType = "flour";
void _gt;

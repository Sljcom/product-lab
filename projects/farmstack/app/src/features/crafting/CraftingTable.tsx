import { Hammer, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CropIcon } from "@/components/illustrations/crops/CropIcon";
import { RECIPES, RECIPE_ORDER } from "@/lib/recipes";
import { useGameStore } from "@/lib/gameStore";
import type { CropType, GoodType } from "@/types/game";

interface RecipeCardProps {
  goodId: GoodType;
  onCraft: (goodId: GoodType) => void;
}

function RecipeCard({ goodId, onCraft }: RecipeCardProps) {
  const { inventory } = useGameStore();
  const recipe = RECIPES[goodId];

  const canCraft = Object.entries(recipe.ingredients).every(
    ([crop, qty]) => (inventory[crop as CropType] ?? 0) >= (qty ?? 0)
  );

  return (
    <div className={`rounded-xl border p-3 transition-colors ${
      canCraft ? "border-meadow-200 bg-meadow-50" : "border-soil-100 bg-cream"
    }`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="text-sm font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>
            {recipe.name}
          </p>
          <p className="text-xs text-harvest-600 font-mono">
            {recipe.sellValue} coins &bull; +{recipe.xpGain} XP
          </p>
        </div>
        <Button
          variant={canCraft ? "harvest" : "secondary"}
          size="sm"
          onClick={() => onCraft(goodId)}
          disabled={!canCraft}
          className="shrink-0 text-xs"
        >
          Craft
        </Button>
      </div>

      <div className="flex items-center gap-1 flex-wrap">
        {Object.entries(recipe.ingredients).map(([crop, qty], i) => {
          const have = inventory[crop as CropType] ?? 0;
          const need = qty ?? 0;
          const ok = have >= need;
          return (
            <div key={crop} className="flex items-center gap-0.5">
              {i > 0 && <ChevronRight className="size-3 text-soil-300" />}
              <div className={`flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-mono ${
                ok ? "bg-meadow-100 text-meadow-700" : "bg-red-50 text-red-600"
              }`}>
                <CropIcon crop={crop as CropType} size={14} />
                {have}/{need}
              </div>
            </div>
          );
        })}
        <span className="text-xs text-soil-400 ml-auto">= {recipe.outputCount}x</span>
      </div>
    </div>
  );
}

interface CraftingTableProps {
  onCraft: (goodId: GoodType) => void;
}

export function CraftingTable({ onCraft }: CraftingTableProps) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <Hammer className="size-5 text-soil-500" />
        <h3 className="font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>Crafting Table</h3>
      </div>
      <div className="flex flex-col gap-2">
        {RECIPE_ORDER.map((goodId) => (
          <RecipeCard key={goodId} goodId={goodId} onCraft={onCraft} />
        ))}
      </div>
    </div>
  );
}

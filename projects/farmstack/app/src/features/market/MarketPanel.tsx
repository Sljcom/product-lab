import { TrendingUp, TrendingDown, Minus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CropIcon } from "@/components/illustrations/crops/CropIcon";
import { getMarketPrices } from "@/lib/market";
import { CROPS } from "@/lib/crops";
import { useGameStore } from "@/lib/gameStore";
import type { CropType } from "@/types/game";

interface MarketPanelProps {
  onBuySeed: (crop: CropType) => void;
}

export function MarketPanel({ onBuySeed }: MarketPanelProps) {
  const prices = getMarketPrices();
  const { seedStock, coins } = useGameStore();

  const cropPrices = prices.filter((p) =>
    ["tomato", "carrot", "wheat", "strawberry", "corn"].includes(p.item)
  );

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <ShoppingCart className="size-5 text-soil-500" />
        <h3 className="font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>
          Seed Market
        </h3>
        <span className="ml-auto text-xs text-soil-400 font-mono">{coins}c available</span>
      </div>

      <div className="flex flex-col gap-2">
        {cropPrices.map((price) => {
          const crop = price.item as CropType;
          const stock = seedStock[crop] ?? 0;
          const seedCost = CROPS[crop]?.seedCost ?? 0;
          const canAfford = coins >= seedCost;
          return (
            <div
              key={price.item}
              className="flex items-center gap-2 rounded-xl border border-soil-100 bg-cream px-3 py-2"
            >
              <CropIcon crop={crop} size={28} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>
                  {price.name}
                </p>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-mono text-harvest-600">{seedCost}c/seed</span>
                  <span className="text-xs text-soil-300">|</span>
                  <span className="flex items-center gap-0.5 text-xs">
                    {price.trend === "up" && <TrendingUp className="size-3 text-meadow-500" />}
                    {price.trend === "down" && <TrendingDown className="size-3 text-red-400" />}
                    {price.trend === "stable" && <Minus className="size-3 text-soil-400" />}
                    <span className={`font-mono ${
                      price.trend === "up" ? "text-meadow-600" : price.trend === "down" ? "text-red-500" : "text-soil-500"
                    }`}>
                      sells {price.currentValue}c
                    </span>
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs text-soil-400 font-mono">{stock} seeds</p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => onBuySeed(crop)}
                  disabled={!canAfford}
                  className="mt-1 text-xs px-2 py-0.5"
                >
                  Buy x3
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

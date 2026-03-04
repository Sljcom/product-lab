import { useState } from "react";
import { Pickaxe, Flame, Hammer, Users, Star } from "lucide-react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { formatGold } from "@/lib/format";
import type { Upgrade, UpgradeCategory } from "@/engine/types";
import { UPGRADES } from "@/lib/constants";

interface UpgradeBarProps {
  gold: number;
  getLevel: (id: string) => number;
  getCost: (upgrade: Upgrade) => number;
  onPurchase: (upgrade: Upgrade) => void;
  canPrestige: boolean;
  onPrestige: () => void;
  prestigeLevel: number;
}

const CATEGORY_ICONS: Record<UpgradeCategory, React.ReactNode> = {
  mine: <Pickaxe className="size-4" />,
  furnace: <Flame className="size-4" />,
  workbench: <Hammer className="size-4" />,
  worker: <Users className="size-4" />,
};

const CATEGORY_LABELS: Record<UpgradeCategory, string> = {
  mine: "Mine",
  furnace: "Furnace",
  workbench: "Workbench",
  worker: "Workers",
};

export function UpgradeBar({
  gold,
  getLevel,
  getCost,
  onPurchase,
  canPrestige,
  onPrestige,
  prestigeLevel,
}: UpgradeBarProps) {
  const [activeCategory, setActiveCategory] = useState<UpgradeCategory>("mine");
  const categories: UpgradeCategory[] = ["mine", "furnace", "workbench", "worker"];
  const filtered = UPGRADES.filter((u) => u.category === activeCategory);

  return (
    <div className="pointer-events-auto flex flex-col gap-1 rounded-t-xl border-t border-ash/40 bg-shadow/85 px-3 py-2 backdrop-blur-md">
      {/* Category tabs */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={clsx(
                "flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors",
                activeCategory === cat
                  ? "bg-ember/10 text-ember"
                  : "text-iron hover:text-smoke"
              )}
            >
              {CATEGORY_ICONS[cat]}
              <span className="hidden sm:inline">{CATEGORY_LABELS[cat]}</span>
            </button>
          ))}
        </div>

        {/* Prestige button */}
        <Button
          variant={canPrestige ? "primary" : "ghost"}
          size="sm"
          disabled={!canPrestige}
          onClick={onPrestige}
          className="gap-1"
        >
          <Star className="size-3.5" />
          Reforge
          {prestigeLevel > 0 && (
            <span className="ml-0.5 font-mono text-[10px]">({prestigeLevel})</span>
          )}
        </Button>
      </div>

      {/* Upgrade buttons */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filtered.map((upgrade) => {
          const level = getLevel(upgrade.id);
          const cost = getCost(upgrade);
          const maxed = level >= upgrade.maxLevel;
          const affordable = gold >= cost;

          return (
            <button
              key={upgrade.id}
              onClick={() => !maxed && affordable && onPurchase(upgrade)}
              disabled={maxed || !affordable}
              className={clsx(
                "flex min-w-[120px] shrink-0 flex-col gap-0.5 rounded-lg border px-3 py-1.5 text-left transition-all",
                maxed
                  ? "border-copper-green/30 bg-copper-green/5 text-copper-green"
                  : affordable
                    ? "border-ember/30 bg-ember/5 text-parchment hover:border-ember/60 hover:bg-ember/10"
                    : "border-ash/30 bg-steel/30 text-iron"
              )}
            >
              <span className="text-xs font-medium">{upgrade.name}</span>
              <span className="text-[10px] text-iron">{upgrade.description}</span>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-smoke">
                  Lv {level}/{upgrade.maxLevel}
                </span>
                {!maxed && (
                  <span className={clsx("font-mono text-[10px]", affordable ? "text-molten" : "text-iron")}>
                    {formatGold(cost)}g
                  </span>
                )}
                {maxed && (
                  <span className="text-[10px] text-copper-green">MAX</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

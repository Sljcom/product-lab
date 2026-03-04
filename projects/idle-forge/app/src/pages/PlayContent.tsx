import { useCallback } from "react";
import { GameCanvas } from "@/game/GameCanvas";
import { useGameEngine } from "@/game/useGameEngine";
import { TopBar } from "@/hud/TopBar";
import { ResourcePanel } from "@/hud/ResourcePanel";
import { OrderBoard } from "@/hud/OrderBoard";
import { UpgradeBar } from "@/hud/UpgradeBar";
import { CraftingQueue } from "@/hud/CraftingQueue";
import { CraftingPanel } from "@/hud/CraftingPanel";
import type { OreType, Upgrade } from "@/engine/types";
import { UPGRADES, PRESTIGE_MIN_LEVEL } from "@/lib/constants";

export function PlayContent() {
  const { state, engine } = useGameEngine();

  const handleMineOre = useCallback(
    (type: OreType) => engine.mineOre(type),
    [engine]
  );

  const handleFulfillOrder = useCallback(
    (orderId: string) => engine.fulfillOrder(orderId),
    [engine]
  );

  const handlePurchaseUpgrade = useCallback(
    (upgrade: Upgrade) => engine.purchaseUpgrade(upgrade),
    [engine]
  );

  const handlePrestige = useCallback(() => {
    if (confirm("Reforge your forge? All progress will reset, but you'll earn permanent bonuses.")) {
      engine.doPrestige();
    }
  }, [engine]);

  const getUpgradeLevel = useCallback(
    (id: string) => engine.getUpgrades().getLevel(id),
    [engine]
  );

  const getUpgradeCost = useCallback(
    (upgrade: Upgrade) => engine.getUpgrades().getCost(upgrade),
    [engine]
  );

  const xpForNextLevel = engine.getXpForLevel(state.level);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-shadow">
      {/* Game Canvas (background) */}
      <GameCanvas />

      {/* HUD Overlay */}
      <div className="pointer-events-none absolute inset-0 flex flex-col">
        {/* Top */}
        <TopBar state={state} xpForNextLevel={xpForNextLevel} />

        {/* Middle: side panels */}
        <div className="relative flex flex-1">
          {/* Left: Resources */}
          <div className="flex-none">
            <ResourcePanel
              inventory={state.resources}
              oreCapacity={engine.getResources().getOreCapacity()}
              onMineOre={handleMineOre}
            />
          </div>

          {/* Center: crafting queue + crafting panel */}
          <div className="relative flex flex-1 flex-col items-center justify-center">
            <CraftingQueue queue={state.craftingQueue} />
            <div className="absolute bottom-4">
              <CraftingPanel engine={engine} state={state} />
            </div>
          </div>

          {/* Right: Orders */}
          <div className="flex-none">
            <OrderBoard
              orders={state.orders}
              inventory={state.resources}
              onFulfill={handleFulfillOrder}
            />
          </div>
        </div>

        {/* Bottom: Upgrades */}
        <UpgradeBar
          gold={state.gold}
          getLevel={getUpgradeLevel}
          getCost={getUpgradeCost}
          onPurchase={handlePurchaseUpgrade}
          canPrestige={state.level >= PRESTIGE_MIN_LEVEL}
          onPrestige={handlePrestige}
          prestigeLevel={state.prestige.level}
        />
      </div>
    </div>
  );
}

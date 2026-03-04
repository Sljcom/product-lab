import type { Upgrade, UpgradeState, GameEvent } from "./types";
import { UPGRADES } from "@/lib/constants";

export class UpgradeSystem {
  private states: Map<string, UpgradeState> = new Map();

  constructor(savedStates?: UpgradeState[]) {
    if (savedStates) {
      for (const s of savedStates) {
        this.states.set(s.id, s);
      }
    }
  }

  getStates(): UpgradeState[] {
    return [...this.states.values()];
  }

  getLevel(upgradeId: string): number {
    return this.states.get(upgradeId)?.level ?? 0;
  }

  getCost(upgrade: Upgrade): number {
    const level = this.getLevel(upgrade.id);
    return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, level));
  }

  canPurchase(upgrade: Upgrade, gold: number): boolean {
    const level = this.getLevel(upgrade.id);
    if (level >= upgrade.maxLevel) return false;
    return gold >= this.getCost(upgrade);
  }

  purchase(upgrade: Upgrade, currentGold: number): { newGold: number; event: GameEvent } | null {
    if (!this.canPurchase(upgrade, currentGold)) return null;

    const cost = this.getCost(upgrade);
    const currentLevel = this.getLevel(upgrade.id);
    const newLevel = currentLevel + 1;

    this.states.set(upgrade.id, { id: upgrade.id, level: newLevel });

    return {
      newGold: currentGold - cost,
      event: { type: "upgrade_purchased", upgrade, newLevel },
    };
  }

  getEffectValue(upgradeId: string): number {
    const level = this.getLevel(upgradeId);
    const upgrade = UPGRADES.find((u) => u.id === upgradeId);
    if (!upgrade) return 0;
    return upgrade.effect.valuePerLevel * level;
  }

  getMineSpeedMultiplier(): number {
    return 1 + this.getEffectValue("mine_speed");
  }

  getMineOutputBonus(): number {
    return this.getEffectValue("mine_output");
  }

  getOreCapacityBonus(): number {
    return this.getEffectValue("mine_capacity");
  }

  getFurnaceSpeedMultiplier(): number {
    return 1 + this.getEffectValue("furnace_speed");
  }

  getWorkbenchSpeedMultiplier(): number {
    return 1 + this.getEffectValue("workbench_speed");
  }

  getAutoMinerCount(): number {
    return this.getLevel("worker_miner");
  }

  getAutoSmelterCount(): number {
    return this.getLevel("worker_smelter");
  }

  getAutoSmithCount(): number {
    return this.getLevel("worker_smith");
  }

  reset(): void {
    this.states.clear();
  }
}

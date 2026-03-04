import type { PrestigeState, PrestigeSkill, GameEvent } from "./types";
import { PRESTIGE_MIN_LEVEL, FORGE_STARS_PER_PRESTIGE_BASE } from "@/lib/constants";

export const PRESTIGE_SKILLS: PrestigeSkill[] = [
  {
    id: "ps_mine_speed",
    name: "Masterful Strikes",
    description: "Permanent mining speed bonus",
    maxLevel: 10,
    costPerLevel: 2,
    effect: { type: "speed", target: "mine", valuePerLevel: 0.15 },
  },
  {
    id: "ps_smelt_speed",
    name: "Forge Mastery",
    description: "Permanent smelting speed bonus",
    maxLevel: 10,
    costPerLevel: 2,
    effect: { type: "speed", target: "furnace", valuePerLevel: 0.12 },
  },
  {
    id: "ps_craft_speed",
    name: "Artisan Hands",
    description: "Permanent crafting speed bonus",
    maxLevel: 10,
    costPerLevel: 3,
    effect: { type: "speed", target: "workbench", valuePerLevel: 0.1 },
  },
  {
    id: "ps_gold_bonus",
    name: "Golden Touch",
    description: "Bonus gold from orders",
    maxLevel: 10,
    costPerLevel: 3,
    effect: { type: "output", target: "gold", valuePerLevel: 0.1 },
  },
  {
    id: "ps_start_ore",
    name: "Stockpiler",
    description: "Start with bonus ore after prestige",
    maxLevel: 5,
    costPerLevel: 1,
    effect: { type: "output", target: "start_ore", valuePerLevel: 10 },
  },
];

export class PrestigeSystem {
  private state: PrestigeState;

  constructor(saved?: PrestigeState) {
    this.state = saved ?? {
      level: 0,
      forgeStars: 0,
      totalForgeStars: 0,
      skills: {},
    };
  }

  getState(): PrestigeState {
    return this.state;
  }

  canPrestige(playerLevel: number): boolean {
    return playerLevel >= PRESTIGE_MIN_LEVEL;
  }

  calculateStarsEarned(playerLevel: number, totalGold: number): number {
    const levelBonus = Math.floor((playerLevel - PRESTIGE_MIN_LEVEL + 1) * 0.5);
    const goldBonus = Math.floor(totalGold / 1000);
    return FORGE_STARS_PER_PRESTIGE_BASE + levelBonus + goldBonus;
  }

  prestige(playerLevel: number, totalGold: number): GameEvent | null {
    if (!this.canPrestige(playerLevel)) return null;

    const starsEarned = this.calculateStarsEarned(playerLevel, totalGold);
    this.state.level++;
    this.state.forgeStars += starsEarned;
    this.state.totalForgeStars += starsEarned;

    return {
      type: "prestige",
      newPrestigeLevel: this.state.level,
      starsEarned,
    };
  }

  getSkillLevel(skillId: string): number {
    return this.state.skills[skillId] ?? 0;
  }

  canPurchaseSkill(skill: PrestigeSkill): boolean {
    const currentLevel = this.getSkillLevel(skill.id);
    if (currentLevel >= skill.maxLevel) return false;
    const cost = skill.costPerLevel;
    return this.state.forgeStars >= cost;
  }

  purchaseSkill(skill: PrestigeSkill): boolean {
    if (!this.canPurchaseSkill(skill)) return false;
    this.state.forgeStars -= skill.costPerLevel;
    this.state.skills[skill.id] = this.getSkillLevel(skill.id) + 1;
    return true;
  }

  getPrestigeMineSpeedBonus(): number {
    const skill = PRESTIGE_SKILLS.find((s) => s.id === "ps_mine_speed");
    if (!skill) return 0;
    return this.getSkillLevel(skill.id) * skill.effect.valuePerLevel;
  }

  getPrestigeSmeltSpeedBonus(): number {
    const skill = PRESTIGE_SKILLS.find((s) => s.id === "ps_smelt_speed");
    if (!skill) return 0;
    return this.getSkillLevel(skill.id) * skill.effect.valuePerLevel;
  }

  getPrestigeCraftSpeedBonus(): number {
    const skill = PRESTIGE_SKILLS.find((s) => s.id === "ps_craft_speed");
    if (!skill) return 0;
    return this.getSkillLevel(skill.id) * skill.effect.valuePerLevel;
  }

  getPrestigeGoldBonus(): number {
    const skill = PRESTIGE_SKILLS.find((s) => s.id === "ps_gold_bonus");
    if (!skill) return 0;
    return this.getSkillLevel(skill.id) * skill.effect.valuePerLevel;
  }

  getPrestigeStartOre(): number {
    const skill = PRESTIGE_SKILLS.find((s) => s.id === "ps_start_ore");
    if (!skill) return 0;
    return this.getSkillLevel(skill.id) * skill.effect.valuePerLevel;
  }
}

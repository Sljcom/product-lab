import type { SmeltingRecipe, ComponentRecipe, EquipmentRecipe, Upgrade } from "@/engine/types";

// ─── Game Balance ────────────────────────────────────────────────────────────

export const TICK_RATE_MS = 100; // Engine ticks every 100ms
export const RENDER_FPS = 30;
export const AUTO_SAVE_INTERVAL_MS = 30_000;
export const SAVE_VERSION = 1;

// ─── Mining ──────────────────────────────────────────────────────────────────

export const BASE_ORE_PER_CLICK = 1;
export const BASE_AUTO_MINE_INTERVAL_MS = 3000;
export const ORE_STORAGE_BASE = 50;

// ─── Crafting Durations (ms) ─────────────────────────────────────────────────

export const SMELT_BASE_MS = 5000;
export const COMPONENT_BASE_MS = 8000;
export const EQUIPMENT_BASE_MS = 15000;

// ─── Orders ──────────────────────────────────────────────────────────────────

export const MAX_ACTIVE_ORDERS = 4;
export const ORDER_DEADLINE_BASE_MS = 120_000; // 2 minutes
export const ORDER_BONUS_THRESHOLD = 0.5; // deliver before 50% time = bonus
export const NEW_ORDER_INTERVAL_MS = 30_000;

// ─── Level / XP ──────────────────────────────────────────────────────────────

export const XP_PER_ORDER = 25;
export const XP_PER_LEVEL_BASE = 100;
export const XP_LEVEL_MULTIPLIER = 1.4;

// ─── Prestige ────────────────────────────────────────────────────────────────

export const PRESTIGE_MIN_LEVEL = 10;
export const FORGE_STARS_PER_PRESTIGE_BASE = 5;

// ─── Adventurer Names ────────────────────────────────────────────────────────

export const ADVENTURER_NAMES = [
  "Aldric", "Brynn", "Cedric", "Dahlia", "Elric",
  "Freya", "Gareth", "Helena", "Ivar", "Jasmin",
  "Kael", "Luna", "Magnus", "Nadia", "Orin",
  "Petra", "Quinn", "Rowan", "Sable", "Theron",
] as const;

export const ADVENTURER_TITLES = [
  "the Brave", "the Wanderer", "the Bold", "of the North",
  "the Swift", "the Wise", "Ironheart", "Stormborn",
  "Shadowstep", "the Fierce", "Dawnbringer", "the Silent",
] as const;

// ─── Recipes ─────────────────────────────────────────────────────────────────

export const SMELTING_RECIPES: SmeltingRecipe[] = [
  { recipeType: "smelting", id: "smelt_iron", name: "Iron Ingot", inputs: { iron: 3 }, output: { type: "iron", amount: 1 }, durationMs: SMELT_BASE_MS },
  { recipeType: "smelting", id: "smelt_copper", name: "Copper Ingot", inputs: { copper: 3 }, output: { type: "copper", amount: 1 }, durationMs: SMELT_BASE_MS },
  { recipeType: "smelting", id: "smelt_bronze", name: "Bronze Ingot", inputs: { copper: 2, tin: 1 }, output: { type: "bronze", amount: 1 }, durationMs: SMELT_BASE_MS * 1.2 },
  { recipeType: "smelting", id: "smelt_gold", name: "Gold Ingot", inputs: { gold: 4 }, output: { type: "gold", amount: 1 }, durationMs: SMELT_BASE_MS * 1.5 },
  { recipeType: "smelting", id: "smelt_mithril", name: "Mithril Ingot", inputs: { mithril: 5 }, output: { type: "mithril", amount: 1 }, durationMs: SMELT_BASE_MS * 2 },
];

export const COMPONENT_RECIPES: ComponentRecipe[] = [
  { recipeType: "component", id: "craft_blade", name: "Blade", inputs: { iron: 2 }, output: { type: "blade", amount: 1 }, durationMs: COMPONENT_BASE_MS },
  { recipeType: "component", id: "craft_guard", name: "Guard", inputs: { iron: 1, copper: 1 }, output: { type: "guard", amount: 1 }, durationMs: COMPONENT_BASE_MS },
  { recipeType: "component", id: "craft_hilt", name: "Hilt", inputs: { copper: 1 }, output: { type: "hilt", amount: 1 }, durationMs: COMPONENT_BASE_MS * 0.6 },
  { recipeType: "component", id: "craft_chain", name: "Chain Links", inputs: { iron: 3 }, output: { type: "chain_links", amount: 1 }, durationMs: COMPONENT_BASE_MS * 1.2 },
  { recipeType: "component", id: "craft_plates", name: "Plates", inputs: { iron: 2, bronze: 1 }, output: { type: "plates", amount: 1 }, durationMs: COMPONENT_BASE_MS * 1.3 },
  { recipeType: "component", id: "craft_bowstring", name: "Bowstring", inputs: { copper: 2 }, output: { type: "bowstring", amount: 1 }, durationMs: COMPONENT_BASE_MS * 0.5 },
];

export const EQUIPMENT_RECIPES: EquipmentRecipe[] = [
  { recipeType: "equipment", id: "equip_sword", name: "Iron Sword", inputs: { blade: 1, guard: 1, hilt: 1 }, output: { type: "sword", amount: 1 }, durationMs: EQUIPMENT_BASE_MS, tier: 1, goldValue: 50 },
  { recipeType: "equipment", id: "equip_shield", name: "Iron Shield", inputs: { plates: 2, chain_links: 1 }, output: { type: "shield", amount: 1 }, durationMs: EQUIPMENT_BASE_MS * 1.1, tier: 1, goldValue: 45 },
  { recipeType: "equipment", id: "equip_helmet", name: "Iron Helmet", inputs: { plates: 1, chain_links: 1 }, output: { type: "helmet", amount: 1 }, durationMs: EQUIPMENT_BASE_MS * 0.8, tier: 1, goldValue: 35 },
  { recipeType: "equipment", id: "equip_armor", name: "Chain Armor", inputs: { plates: 2, chain_links: 3 }, output: { type: "armor", amount: 1 }, durationMs: EQUIPMENT_BASE_MS * 1.5, tier: 1, goldValue: 80 },
  { recipeType: "equipment", id: "equip_bow", name: "Hunting Bow", inputs: { hilt: 1, bowstring: 1 }, output: { type: "bow", amount: 1 }, durationMs: EQUIPMENT_BASE_MS * 0.9, tier: 1, goldValue: 40 },
];

// ─── Upgrades ────────────────────────────────────────────────────────────────

export const UPGRADES: Upgrade[] = [
  // Mine upgrades
  {
    id: "mine_speed",
    name: "Faster Mining",
    description: "Reduce auto-mine interval",
    category: "mine",
    maxLevel: 20,
    baseCost: 25,
    costMultiplier: 1.5,
    effect: { type: "speed", target: "mine", valuePerLevel: 0.1 },
  },
  {
    id: "mine_output",
    name: "Rich Veins",
    description: "More ore per mining action",
    category: "mine",
    maxLevel: 15,
    baseCost: 50,
    costMultiplier: 1.6,
    effect: { type: "output", target: "mine", valuePerLevel: 1 },
  },
  {
    id: "mine_capacity",
    name: "Ore Storage",
    description: "Increase maximum ore capacity",
    category: "mine",
    maxLevel: 20,
    baseCost: 30,
    costMultiplier: 1.4,
    effect: { type: "capacity", target: "ore", valuePerLevel: 25 },
  },
  // Furnace upgrades
  {
    id: "furnace_speed",
    name: "Bellows",
    description: "Faster smelting",
    category: "furnace",
    maxLevel: 20,
    baseCost: 40,
    costMultiplier: 1.5,
    effect: { type: "speed", target: "furnace", valuePerLevel: 0.08 },
  },
  {
    id: "furnace_output",
    name: "Efficient Smelting",
    description: "Chance for bonus ingots",
    category: "furnace",
    maxLevel: 10,
    baseCost: 80,
    costMultiplier: 1.7,
    effect: { type: "output", target: "furnace", valuePerLevel: 0.05 },
  },
  // Workbench upgrades
  {
    id: "workbench_speed",
    name: "Better Tools",
    description: "Faster crafting",
    category: "workbench",
    maxLevel: 20,
    baseCost: 50,
    costMultiplier: 1.5,
    effect: { type: "speed", target: "workbench", valuePerLevel: 0.08 },
  },
  // Worker upgrades
  {
    id: "worker_miner",
    name: "Hire Miner",
    description: "Auto-mines ore continuously",
    category: "worker",
    maxLevel: 5,
    baseCost: 100,
    costMultiplier: 2.5,
    effect: { type: "auto", target: "mine", valuePerLevel: 1 },
  },
  {
    id: "worker_smelter",
    name: "Hire Smelter",
    description: "Auto-queues smelting jobs",
    category: "worker",
    maxLevel: 3,
    baseCost: 200,
    costMultiplier: 3,
    effect: { type: "auto", target: "furnace", valuePerLevel: 1 },
  },
  {
    id: "worker_smith",
    name: "Hire Smith",
    description: "Auto-queues crafting jobs",
    category: "worker",
    maxLevel: 3,
    baseCost: 300,
    costMultiplier: 3,
    effect: { type: "auto", target: "workbench", valuePerLevel: 1 },
  },
];

// ─── Resource Types ──────────────────────────────────────────────────────────

export type OreType = "iron" | "copper" | "tin" | "gold" | "mithril";
export type IngotType = "iron" | "copper" | "bronze" | "gold" | "mithril";
export type ComponentType = "blade" | "guard" | "hilt" | "chain_links" | "plates" | "bowstring";
export type EquipmentType = "sword" | "shield" | "helmet" | "armor" | "bow";

export interface ResourceInventory {
  ores: Record<OreType, number>;
  ingots: Record<IngotType, number>;
  components: Record<ComponentType, number>;
  equipment: Record<EquipmentType, number>;
}

// ─── Recipes ─────────────────────────────────────────────────────────────────

export interface SmeltingRecipe {
  recipeType: "smelting";
  id: string;
  name: string;
  inputs: Partial<Record<OreType, number>>;
  output: { type: IngotType; amount: number };
  durationMs: number;
}

export interface ComponentRecipe {
  recipeType: "component";
  id: string;
  name: string;
  inputs: Partial<Record<IngotType, number>>;
  output: { type: ComponentType; amount: number };
  durationMs: number;
}

export interface EquipmentRecipe {
  recipeType: "equipment";
  id: string;
  name: string;
  inputs: Partial<Record<ComponentType, number>>;
  output: { type: EquipmentType; amount: number };
  durationMs: number;
  tier: number;
  goldValue: number;
}

export type Recipe = SmeltingRecipe | ComponentRecipe | EquipmentRecipe;

// ─── Crafting ────────────────────────────────────────────────────────────────

export interface CraftingJob {
  id: string;
  recipe: Recipe;
  startTime: number;
  progress: number; // 0-1
  station: CraftingStation;
}

export type CraftingStation = "furnace" | "workbench_component" | "workbench_equipment";

// ─── Orders ──────────────────────────────────────────────────────────────────

export interface AdventurerOrder {
  id: string;
  adventurer: Adventurer;
  request: { type: EquipmentType; amount: number };
  reward: number;
  bonusReward: number;
  deadline: number; // timestamp
  createdAt: number;
}

export interface Adventurer {
  name: string;
  portrait: AdventurerPortrait;
  title: string;
}

export type AdventurerPortrait = "warrior" | "mage" | "archer" | "knight" | "rogue";

// ─── Upgrades ────────────────────────────────────────────────────────────────

export type UpgradeCategory = "mine" | "furnace" | "workbench" | "worker";

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  category: UpgradeCategory;
  maxLevel: number;
  baseCost: number;
  costMultiplier: number;
  effect: UpgradeEffect;
}

export interface UpgradeEffect {
  type: "speed" | "output" | "capacity" | "auto" | "unlock";
  target: string;
  valuePerLevel: number;
}

export interface UpgradeState {
  id: string;
  level: number;
}

// ─── Prestige ────────────────────────────────────────────────────────────────

export interface PrestigeState {
  level: number;
  forgeStars: number;
  totalForgeStars: number;
  skills: Record<string, number>;
}

export interface PrestigeSkill {
  id: string;
  name: string;
  description: string;
  maxLevel: number;
  costPerLevel: number;
  effect: UpgradeEffect;
  requires?: string;
}

// ─── Game State ──────────────────────────────────────────────────────────────

export interface GameState {
  resources: ResourceInventory;
  gold: number;
  level: number;
  experience: number;
  upgrades: UpgradeState[];
  prestige: PrestigeState;
  craftingQueue: CraftingJob[];
  orders: AdventurerOrder[];
  completedOrders: number;
  totalGoldEarned: number;
  clickCount: number;
  lastSaveTime: number;
  lastTickTime: number;
  tutorialStep: number;
  settings: GameSettings;
}

export interface GameSettings {
  soundEnabled: boolean;
  soundVolume: number;
  autoSaveInterval: number;
  notificationsEnabled: boolean;
}

// ─── Events ──────────────────────────────────────────────────────────────────

export type GameEvent =
  | { type: "ore_mined"; oreType: OreType; amount: number }
  | { type: "smelting_complete"; ingotType: IngotType; amount: number }
  | { type: "component_crafted"; componentType: ComponentType; amount: number }
  | { type: "equipment_crafted"; equipmentType: EquipmentType; amount: number }
  | { type: "order_delivered"; order: AdventurerOrder; gold: number; bonus: boolean }
  | { type: "upgrade_purchased"; upgrade: Upgrade; newLevel: number }
  | { type: "level_up"; newLevel: number }
  | { type: "prestige"; newPrestigeLevel: number; starsEarned: number }
  | { type: "new_order"; order: AdventurerOrder };

export type GameEventListener = (event: GameEvent) => void;

// ─── Save Format ─────────────────────────────────────────────────────────────

export interface SaveData {
  version: number;
  state: GameState;
  savedAt: number;
}

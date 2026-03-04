import type {
  GameState,
  GameEvent,
  GameEventListener,
  OreType,
  SmeltingRecipe,
  ComponentRecipe,
  EquipmentRecipe,
  Upgrade,
  GameSettings,
} from "./types";
import { ResourceManager, createEmptyInventory } from "./ResourceManager";
import { CraftingSystem } from "./CraftingSystem";
import { OrderSystem } from "./OrderSystem";
import { UpgradeSystem } from "./UpgradeSystem";
import { PrestigeSystem } from "./PrestigeSystem";
import { SaveManager } from "./SaveManager";
import {
  TICK_RATE_MS,
  AUTO_SAVE_INTERVAL_MS,
  BASE_ORE_PER_CLICK,
  BASE_AUTO_MINE_INTERVAL_MS,
  XP_PER_ORDER,
  XP_PER_LEVEL_BASE,
  XP_LEVEL_MULTIPLIER,
  ORE_STORAGE_BASE,
} from "@/lib/constants";

export class GameEngine {
  private state: GameState;
  private resources: ResourceManager;
  private crafting: CraftingSystem;
  private orders: OrderSystem;
  private upgrades: UpgradeSystem;
  private prestige: PrestigeSystem;
  private saveManager: SaveManager;
  private listeners: GameEventListener[] = [];
  private tickInterval: ReturnType<typeof setInterval> | null = null;
  private autoSaveInterval: ReturnType<typeof setInterval> | null = null;
  private autoMineAccumulator = 0;
  private running = false;

  constructor() {
    this.saveManager = new SaveManager();
    this.resources = new ResourceManager();
    this.crafting = new CraftingSystem();
    this.orders = new OrderSystem();
    this.upgrades = new UpgradeSystem();
    this.prestige = new PrestigeSystem();
    this.state = this.createInitialState();
  }

  private createInitialState(): GameState {
    return {
      resources: createEmptyInventory(),
      gold: 0,
      level: 1,
      experience: 0,
      upgrades: [],
      prestige: { level: 0, forgeStars: 0, totalForgeStars: 0, skills: {} },
      craftingQueue: [],
      orders: [],
      completedOrders: 0,
      totalGoldEarned: 0,
      clickCount: 0,
      lastSaveTime: Date.now(),
      lastTickTime: Date.now(),
      tutorialStep: 0,
      settings: {
        soundEnabled: true,
        soundVolume: 0.5,
        autoSaveInterval: AUTO_SAVE_INTERVAL_MS,
        notificationsEnabled: true,
      },
    };
  }

  // ─── Lifecycle ──────────────────────────────────────────────────────────

  init(): void {
    const saved = this.saveManager.loadFromLocal();
    if (saved) {
      this.loadState(saved);
    } else {
      this.state = this.createInitialState();
      this.syncManagersFromState();
      this.orders.spawnInitialOrders(this.state.level);
      this.syncStateFromManagers();
    }
  }

  start(): void {
    if (this.running) return;
    this.running = true;

    this.tickInterval = setInterval(() => {
      this.tick(TICK_RATE_MS);
    }, TICK_RATE_MS);

    this.autoSaveInterval = setInterval(() => {
      this.save();
    }, this.state.settings.autoSaveInterval);
  }

  stop(): void {
    this.running = false;
    if (this.tickInterval) {
      clearInterval(this.tickInterval);
      this.tickInterval = null;
    }
    if (this.autoSaveInterval) {
      clearInterval(this.autoSaveInterval);
      this.autoSaveInterval = null;
    }
    this.save();
  }

  // ─── Tick ───────────────────────────────────────────────────────────────

  private tick(deltaMs: number): void {
    // Update crafting speed multipliers from upgrades + prestige
    this.crafting.setSpeedMultiplier(
      "furnace",
      this.upgrades.getFurnaceSpeedMultiplier() * (1 + this.prestige.getPrestigeSmeltSpeedBonus())
    );
    this.crafting.setSpeedMultiplier(
      "workbench_component",
      this.upgrades.getWorkbenchSpeedMultiplier() * (1 + this.prestige.getPrestigeCraftSpeedBonus())
    );
    this.crafting.setSpeedMultiplier(
      "workbench_equipment",
      this.upgrades.getWorkbenchSpeedMultiplier() * (1 + this.prestige.getPrestigeCraftSpeedBonus())
    );

    // Auto-mining
    const autoMiners = this.upgrades.getAutoMinerCount();
    if (autoMiners > 0) {
      const mineSpeed = this.upgrades.getMineSpeedMultiplier() * (1 + this.prestige.getPrestigeMineSpeedBonus());
      const adjustedInterval = BASE_AUTO_MINE_INTERVAL_MS / mineSpeed;
      this.autoMineAccumulator += deltaMs;
      while (this.autoMineAccumulator >= adjustedInterval) {
        this.autoMineAccumulator -= adjustedInterval;
        const amount = BASE_ORE_PER_CLICK + Math.floor(this.upgrades.getMineOutputBonus());
        const oreTypes: OreType[] = ["iron", "copper", "tin"];
        const oreType = oreTypes[Math.floor(Math.random() * oreTypes.length)]!;
        const added = this.resources.addOre(oreType, amount * autoMiners);
        if (added > 0) {
          this.emit({ type: "ore_mined", oreType, amount: added });
        }
      }
    }

    // Process crafting
    const craftEvents = this.crafting.tick(deltaMs, this.resources);
    for (const evt of craftEvents) {
      this.emit(evt);
    }

    // Process orders
    const orderEvents = this.orders.tick(deltaMs, this.state.level);
    for (const evt of orderEvents) {
      this.emit(evt);
    }

    // Sync state
    this.state.lastTickTime = Date.now();
    this.syncStateFromManagers();
  }

  // ─── Player Actions ─────────────────────────────────────────────────────

  mineOre(oreType: OreType): void {
    const outputBonus = Math.floor(this.upgrades.getMineOutputBonus());
    const amount = BASE_ORE_PER_CLICK + outputBonus;
    const added = this.resources.addOre(oreType, amount);
    if (added > 0) {
      this.state.clickCount++;
      this.emit({ type: "ore_mined", oreType, amount: added });
    }
  }

  startSmelting(recipe: SmeltingRecipe): boolean {
    return this.crafting.startSmelting(recipe, this.resources);
  }

  startComponentCraft(recipe: ComponentRecipe): boolean {
    return this.crafting.startComponentCraft(recipe, this.resources);
  }

  startEquipmentCraft(recipe: EquipmentRecipe): boolean {
    return this.crafting.startEquipmentCraft(recipe, this.resources);
  }

  fulfillOrder(orderId: string): void {
    const event = this.orders.tryFulfillOrder(orderId, this.resources);
    if (event) {
      const goldBonus = 1 + this.prestige.getPrestigeGoldBonus();
      const gold = Math.floor(event.gold * goldBonus);
      this.state.gold += gold;
      this.state.totalGoldEarned += gold;
      this.state.experience += XP_PER_ORDER;
      this.emit(event);
      this.checkLevelUp();
    }
  }

  purchaseUpgrade(upgrade: Upgrade): boolean {
    const result = this.upgrades.purchase(upgrade, this.state.gold);
    if (!result) return false;
    this.state.gold = result.newGold;
    this.emit(result.event);

    // Update resource capacity if it's a capacity upgrade
    if (upgrade.id === "mine_capacity") {
      this.resources.setOreCapacity(ORE_STORAGE_BASE + this.upgrades.getOreCapacityBonus());
    }

    return true;
  }

  doPrestige(): boolean {
    const event = this.prestige.prestige(this.state.level, this.state.totalGoldEarned);
    if (!event) return false;

    // Reset non-prestige state
    this.state.gold = 0;
    this.state.level = 1;
    this.state.experience = 0;
    this.state.totalGoldEarned = 0;
    this.state.completedOrders = 0;
    this.state.clickCount = 0;
    this.autoMineAccumulator = 0;
    this.resources = new ResourceManager();
    this.crafting = new CraftingSystem();
    this.orders = new OrderSystem();
    this.upgrades = new UpgradeSystem();

    // Apply prestige start ore bonus
    const startOre = this.prestige.getPrestigeStartOre();
    if (startOre > 0) {
      this.resources.addOre("iron", startOre);
    }

    this.orders.spawnInitialOrders(1);
    this.emit(event);
    this.syncStateFromManagers();
    this.save();
    return true;
  }

  // ─── Level System ───────────────────────────────────────────────────────

  private checkLevelUp(): void {
    const xpRequired = this.getXpForLevel(this.state.level);
    while (this.state.experience >= xpRequired) {
      this.state.experience -= xpRequired;
      this.state.level++;
      this.emit({ type: "level_up", newLevel: this.state.level });
    }
  }

  getXpForLevel(level: number): number {
    return Math.floor(XP_PER_LEVEL_BASE * Math.pow(XP_LEVEL_MULTIPLIER, level - 1));
  }

  // ─── State Sync ─────────────────────────────────────────────────────────

  private syncManagersFromState(): void {
    this.resources.setInventory(this.state.resources);
    this.crafting.setQueue(this.state.craftingQueue);
    this.orders.setOrders(this.state.orders);
    this.orders.setCompletedOrders(this.state.completedOrders);
    this.upgrades = new UpgradeSystem(this.state.upgrades);
    this.prestige = new PrestigeSystem(this.state.prestige);
    this.resources.setOreCapacity(ORE_STORAGE_BASE + this.upgrades.getOreCapacityBonus());
  }

  private syncStateFromManagers(): void {
    this.state.resources = this.resources.getInventory();
    this.state.craftingQueue = this.crafting.getQueue();
    this.state.orders = this.orders.getOrders();
    this.state.completedOrders = this.orders.getCompletedOrders();
    this.state.upgrades = this.upgrades.getStates();
    this.state.prestige = this.prestige.getState();
  }

  private loadState(saved: GameState): void {
    this.state = saved;
    this.syncManagersFromState();

    // Calculate offline progress
    const offline = this.saveManager.calculateOfflineProgress(saved);
    if (offline.elapsedMs > 5000) {
      for (const [oreType, amount] of Object.entries(offline.oreGained)) {
        if (amount > 0) {
          this.resources.addOre(oreType as OreType, amount);
        }
      }
    }
    this.syncStateFromManagers();
  }

  // ─── Save/Load ──────────────────────────────────────────────────────────

  save(): void {
    this.syncStateFromManagers();
    this.saveManager.saveToLocal(this.state);
  }

  deleteSave(): void {
    this.saveManager.deleteLocal();
    this.state = this.createInitialState();
    this.syncManagersFromState();
    this.orders.spawnInitialOrders(1);
    this.syncStateFromManagers();
  }

  exportSave(): string {
    this.syncStateFromManagers();
    return this.saveManager.exportSave(this.state);
  }

  importSave(json: string): boolean {
    const state = this.saveManager.importSave(json);
    if (!state) return false;
    this.loadState(state);
    return true;
  }

  // ─── Event System ───────────────────────────────────────────────────────

  addEventListener(listener: GameEventListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private emit(event: GameEvent): void {
    for (const listener of this.listeners) {
      listener(event);
    }
  }

  // ─── Getters ────────────────────────────────────────────────────────────

  getState(): GameState {
    this.syncStateFromManagers();
    return this.state;
  }

  getResources(): ResourceManager {
    return this.resources;
  }

  getCrafting(): CraftingSystem {
    return this.crafting;
  }

  getOrders(): OrderSystem {
    return this.orders;
  }

  getUpgrades(): UpgradeSystem {
    return this.upgrades;
  }

  getPrestige(): PrestigeSystem {
    return this.prestige;
  }

  getSettings(): GameSettings {
    return this.state.settings;
  }

  updateSettings(partial: Partial<GameSettings>): void {
    this.state.settings = { ...this.state.settings, ...partial };
  }

  getTutorialStep(): number {
    return this.state.tutorialStep;
  }

  advanceTutorial(): void {
    this.state.tutorialStep++;
  }

  isRunning(): boolean {
    return this.running;
  }
}

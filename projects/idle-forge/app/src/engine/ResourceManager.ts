import type {
  ResourceInventory,
  OreType,
  IngotType,
  ComponentType,
  EquipmentType,
} from "./types";
import { ORE_STORAGE_BASE } from "@/lib/constants";

export function createEmptyInventory(): ResourceInventory {
  return {
    ores: { iron: 0, copper: 0, tin: 0, gold: 0, mithril: 0 },
    ingots: { iron: 0, copper: 0, bronze: 0, gold: 0, mithril: 0 },
    components: { blade: 0, guard: 0, hilt: 0, chain_links: 0, plates: 0, bowstring: 0 },
    equipment: { sword: 0, shield: 0, helmet: 0, armor: 0, bow: 0 },
  };
}

export class ResourceManager {
  private inventory: ResourceInventory;
  private oreCapacity: number;

  constructor(inventory?: ResourceInventory, capacityBonus = 0) {
    this.inventory = inventory ?? createEmptyInventory();
    this.oreCapacity = ORE_STORAGE_BASE + capacityBonus;
  }

  getInventory(): ResourceInventory {
    return this.inventory;
  }

  setInventory(inv: ResourceInventory): void {
    this.inventory = inv;
  }

  getOreCapacity(): number {
    return this.oreCapacity;
  }

  setOreCapacity(cap: number): void {
    this.oreCapacity = cap;
  }

  // ─── Ore Operations ─────────────────────────────────────────────────────

  addOre(type: OreType, amount: number): number {
    const current = this.inventory.ores[type];
    const space = this.oreCapacity - current;
    const added = Math.min(amount, Math.max(0, space));
    this.inventory.ores[type] = current + added;
    return added;
  }

  removeOre(type: OreType, amount: number): boolean {
    if (this.inventory.ores[type] < amount) return false;
    this.inventory.ores[type] -= amount;
    return true;
  }

  getOre(type: OreType): number {
    return this.inventory.ores[type];
  }

  // ─── Ingot Operations ───────────────────────────────────────────────────

  addIngot(type: IngotType, amount: number): void {
    this.inventory.ingots[type] += amount;
  }

  removeIngot(type: IngotType, amount: number): boolean {
    if (this.inventory.ingots[type] < amount) return false;
    this.inventory.ingots[type] -= amount;
    return true;
  }

  getIngot(type: IngotType): number {
    return this.inventory.ingots[type];
  }

  // ─── Component Operations ───────────────────────────────────────────────

  addComponent(type: ComponentType, amount: number): void {
    this.inventory.components[type] += amount;
  }

  removeComponent(type: ComponentType, amount: number): boolean {
    if (this.inventory.components[type] < amount) return false;
    this.inventory.components[type] -= amount;
    return true;
  }

  getComponent(type: ComponentType): number {
    return this.inventory.components[type];
  }

  // ─── Equipment Operations ───────────────────────────────────────────────

  addEquipment(type: EquipmentType, amount: number): void {
    this.inventory.equipment[type] += amount;
  }

  removeEquipment(type: EquipmentType, amount: number): boolean {
    if (this.inventory.equipment[type] < amount) return false;
    this.inventory.equipment[type] -= amount;
    return true;
  }

  getEquipment(type: EquipmentType): number {
    return this.inventory.equipment[type];
  }

  // ─── Checks ─────────────────────────────────────────────────────────────

  hasOres(requirements: Partial<Record<OreType, number>>): boolean {
    for (const [type, amount] of Object.entries(requirements)) {
      if (this.inventory.ores[type as OreType] < (amount ?? 0)) return false;
    }
    return true;
  }

  hasIngots(requirements: Partial<Record<IngotType, number>>): boolean {
    for (const [type, amount] of Object.entries(requirements)) {
      if (this.inventory.ingots[type as IngotType] < (amount ?? 0)) return false;
    }
    return true;
  }

  hasComponents(requirements: Partial<Record<ComponentType, number>>): boolean {
    for (const [type, amount] of Object.entries(requirements)) {
      if (this.inventory.components[type as ComponentType] < (amount ?? 0)) return false;
    }
    return true;
  }

  consumeOres(requirements: Partial<Record<OreType, number>>): boolean {
    if (!this.hasOres(requirements)) return false;
    for (const [type, amount] of Object.entries(requirements)) {
      this.inventory.ores[type as OreType] -= amount ?? 0;
    }
    return true;
  }

  consumeIngots(requirements: Partial<Record<IngotType, number>>): boolean {
    if (!this.hasIngots(requirements)) return false;
    for (const [type, amount] of Object.entries(requirements)) {
      this.inventory.ingots[type as IngotType] -= amount ?? 0;
    }
    return true;
  }

  consumeComponents(requirements: Partial<Record<ComponentType, number>>): boolean {
    if (!this.hasComponents(requirements)) return false;
    for (const [type, amount] of Object.entries(requirements)) {
      this.inventory.components[type as ComponentType] -= amount ?? 0;
    }
    return true;
  }
}

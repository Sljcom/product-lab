import type {
  AdventurerOrder,
  Adventurer,
  AdventurerPortrait,
  EquipmentType,
  GameEvent,
} from "./types";
import type { ResourceManager } from "./ResourceManager";
import {
  ADVENTURER_NAMES,
  ADVENTURER_TITLES,
  MAX_ACTIVE_ORDERS,
  ORDER_DEADLINE_BASE_MS,
  ORDER_BONUS_THRESHOLD,
  NEW_ORDER_INTERVAL_MS,
  EQUIPMENT_RECIPES,
} from "@/lib/constants";

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

function pickRandom<T>(arr: readonly T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length)]!;
}

export class OrderSystem {
  private orders: AdventurerOrder[] = [];
  private timeSinceLastOrder = 0;
  private completedOrders = 0;
  private nextOrderId = 1;

  getOrders(): AdventurerOrder[] {
    return this.orders;
  }

  setOrders(orders: AdventurerOrder[]): void {
    this.orders = orders;
  }

  getCompletedOrders(): number {
    return this.completedOrders;
  }

  setCompletedOrders(count: number): void {
    this.completedOrders = count;
  }

  private generateAdventurer(): Adventurer {
    const rng = seededRandom(Date.now() + this.nextOrderId);
    const portraits: AdventurerPortrait[] = ["warrior", "mage", "archer", "knight", "rogue"];
    return {
      name: pickRandom(ADVENTURER_NAMES, rng),
      portrait: pickRandom(portraits, rng),
      title: pickRandom(ADVENTURER_TITLES, rng),
    };
  }

  generateOrder(playerLevel: number): AdventurerOrder {
    const rng = seededRandom(Date.now() + this.nextOrderId);
    const equipTypes: EquipmentType[] = ["sword", "shield", "helmet", "armor", "bow"];
    const requestType = pickRandom(equipTypes, rng);
    const recipe = EQUIPMENT_RECIPES.find((r) => r.output.type === requestType);
    const baseGold = recipe?.goldValue ?? 50;
    const levelMul = 1 + playerLevel * 0.1;
    const reward = Math.floor(baseGold * levelMul);
    const bonusReward = Math.floor(reward * 0.5);
    const deadline = Date.now() + ORDER_DEADLINE_BASE_MS * (1 + playerLevel * 0.05);

    const order: AdventurerOrder = {
      id: `order_${this.nextOrderId++}`,
      adventurer: this.generateAdventurer(),
      request: { type: requestType, amount: 1 },
      reward,
      bonusReward,
      deadline,
      createdAt: Date.now(),
    };

    return order;
  }

  tick(deltaMs: number, playerLevel: number): GameEvent[] {
    const events: GameEvent[] = [];

    // Expire orders past deadline
    const now = Date.now();
    this.orders = this.orders.filter((o) => o.deadline > now);

    // Generate new orders
    this.timeSinceLastOrder += deltaMs;
    if (this.orders.length < MAX_ACTIVE_ORDERS && this.timeSinceLastOrder >= NEW_ORDER_INTERVAL_MS) {
      const order = this.generateOrder(playerLevel);
      this.orders.push(order);
      this.timeSinceLastOrder = 0;
      events.push({ type: "new_order", order });
    }

    return events;
  }

  tryFulfillOrder(orderId: string, resources: ResourceManager): GameEvent | null {
    const orderIdx = this.orders.findIndex((o) => o.id === orderId);
    if (orderIdx === -1) return null;

    const order = this.orders[orderIdx]!;
    const { type, amount } = order.request;

    if (resources.getEquipment(type) < amount) return null;
    resources.removeEquipment(type, amount);

    const now = Date.now();
    const elapsed = now - order.createdAt;
    const totalDuration = order.deadline - order.createdAt;
    const isBonus = elapsed / totalDuration < ORDER_BONUS_THRESHOLD;
    const gold = isBonus ? order.reward + order.bonusReward : order.reward;

    this.orders.splice(orderIdx, 1);
    this.completedOrders++;

    return {
      type: "order_delivered",
      order,
      gold,
      bonus: isBonus,
    };
  }

  spawnInitialOrders(playerLevel: number): void {
    while (this.orders.length < 2) {
      const order = this.generateOrder(playerLevel);
      this.orders.push(order);
    }
  }
}

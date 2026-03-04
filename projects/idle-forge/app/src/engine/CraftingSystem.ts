import type {
  CraftingJob,
  CraftingStation,
  SmeltingRecipe,
  ComponentRecipe,
  EquipmentRecipe,
  GameEvent,
} from "./types";
import type { ResourceManager } from "./ResourceManager";

let nextJobId = 1;

function generateJobId(): string {
  return `job_${nextJobId++}`;
}

export class CraftingSystem {
  private queue: CraftingJob[] = [];
  private speedMultipliers: Record<CraftingStation, number> = {
    furnace: 1,
    workbench_component: 1,
    workbench_equipment: 1,
  };

  getQueue(): CraftingJob[] {
    return this.queue;
  }

  setQueue(queue: CraftingJob[]): void {
    this.queue = queue;
  }

  setSpeedMultiplier(station: CraftingStation, multiplier: number): void {
    this.speedMultipliers[station] = multiplier;
  }

  getSpeedMultiplier(station: CraftingStation): number {
    return this.speedMultipliers[station];
  }

  // ─── Start Crafting ─────────────────────────────────────────────────────

  startSmelting(recipe: SmeltingRecipe, resources: ResourceManager): boolean {
    if (!resources.consumeOres(recipe.inputs)) return false;
    this.queue.push({
      id: generateJobId(),
      recipe,
      startTime: Date.now(),
      progress: 0,
      station: "furnace",
    });
    return true;
  }

  startComponentCraft(recipe: ComponentRecipe, resources: ResourceManager): boolean {
    if (!resources.consumeIngots(recipe.inputs)) return false;
    this.queue.push({
      id: generateJobId(),
      recipe,
      startTime: Date.now(),
      progress: 0,
      station: "workbench_component",
    });
    return true;
  }

  startEquipmentCraft(recipe: EquipmentRecipe, resources: ResourceManager): boolean {
    if (!resources.consumeComponents(recipe.inputs)) return false;
    this.queue.push({
      id: generateJobId(),
      recipe,
      startTime: Date.now(),
      progress: 0,
      station: "workbench_equipment",
    });
    return true;
  }

  // ─── Tick ───────────────────────────────────────────────────────────────

  tick(deltaMs: number, resources: ResourceManager): GameEvent[] {
    const events: GameEvent[] = [];
    const completed: string[] = [];

    for (const job of this.queue) {
      const speedMul = this.speedMultipliers[job.station];
      const adjustedDuration = job.recipe.durationMs / speedMul;
      const progressIncrement = deltaMs / adjustedDuration;
      job.progress = Math.min(1, job.progress + progressIncrement);

      if (job.progress >= 1) {
        completed.push(job.id);
        const recipe = job.recipe;

        switch (recipe.recipeType) {
          case "smelting":
            resources.addIngot(recipe.output.type, recipe.output.amount);
            events.push({
              type: "smelting_complete",
              ingotType: recipe.output.type,
              amount: recipe.output.amount,
            });
            break;
          case "component":
            resources.addComponent(recipe.output.type, recipe.output.amount);
            events.push({
              type: "component_crafted",
              componentType: recipe.output.type,
              amount: recipe.output.amount,
            });
            break;
          case "equipment":
            resources.addEquipment(recipe.output.type, recipe.output.amount);
            events.push({
              type: "equipment_crafted",
              equipmentType: recipe.output.type,
              amount: recipe.output.amount,
            });
            break;
        }
      }
    }

    this.queue = this.queue.filter((j) => !completed.includes(j.id));
    return events;
  }

  getActiveJobCount(station: CraftingStation): number {
    return this.queue.filter((j) => j.station === station).length;
  }

  cancelJob(jobId: string): void {
    this.queue = this.queue.filter((j) => j.id !== jobId);
  }
}

import type { GameState } from "@/types/game";

const SAVE_KEY = "farmstack_save";
const SAVE_VERSION = 1;

interface SaveData {
  version: number;
  state: GameState;
}

export function saveGame(state: GameState): void {
  try {
    const data: SaveData = { version: SAVE_VERSION, state };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // localStorage might be full or unavailable
    console.warn("Could not save game state");
  }
}

export function loadGame(): GameState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as SaveData;
    if (data.version !== SAVE_VERSION) return null;
    return data.state;
  } catch {
    return null;
  }
}

export function exportSaveCode(state: GameState): string {
  const minimal = {
    farmName: state.farmName,
    coins: state.coins,
    xp: state.xp,
    level: state.level,
    totalHarvested: state.totalHarvested,
    inventory: state.inventory,
    seedStock: state.seedStock,
    completedMilestones: state.completedMilestones,
    ownedCosmetics: state.ownedCosmetics,
    tutorialStep: state.tutorialStep,
    zones: state.zones.map((z) => ({
      id: z.id,
      unlocked: z.unlocked,
      plots: z.plots.map((p) => ({
        id: p.id,
        crop: p.crop,
        plantedAt: p.plantedAt,
        growthDuration: p.growthDuration,
        status: p.status,
      })),
    })),
  };
  return btoa(JSON.stringify(minimal));
}

export function clearSave(): void {
  localStorage.removeItem(SAVE_KEY);
}

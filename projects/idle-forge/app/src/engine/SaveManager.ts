import type { GameState, SaveData } from "./types";
import { SAVE_VERSION } from "@/lib/constants";

const SAVE_KEY = "idleforge_save";

export class SaveManager {
  saveToLocal(state: GameState): void {
    const data: SaveData = {
      version: SAVE_VERSION,
      state: { ...state, lastSaveTime: Date.now() },
      savedAt: Date.now(),
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch {
      // Storage full or unavailable — fail silently
    }
  }

  loadFromLocal(): GameState | null {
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

  deleteLocal(): void {
    localStorage.removeItem(SAVE_KEY);
  }

  exportSave(state: GameState): string {
    const data: SaveData = {
      version: SAVE_VERSION,
      state,
      savedAt: Date.now(),
    };
    return JSON.stringify(data, null, 2);
  }

  importSave(json: string): GameState | null {
    try {
      const data = JSON.parse(json) as SaveData;
      if (data.version !== SAVE_VERSION) return null;
      if (!data.state || typeof data.state.gold !== "number") return null;
      return data.state;
    } catch {
      return null;
    }
  }

  calculateOfflineProgress(state: GameState): {
    elapsedMs: number;
    oreGained: Record<string, number>;
  } {
    const now = Date.now();
    const elapsedMs = now - state.lastTickTime;
    const maxOfflineMs = 8 * 60 * 60 * 1000; // 8 hours max offline
    const cappedElapsed = Math.min(elapsedMs, maxOfflineMs);

    // Simple offline calculation: auto-miners produce ore
    const oreGained: Record<string, number> = {};
    if (cappedElapsed > 1000) {
      // Base ore per second from auto-miners (rough approximation)
      const seconds = cappedElapsed / 1000;
      const ironPerSecond = 0.5; // simplified base rate
      oreGained["iron"] = Math.floor(ironPerSecond * seconds);
    }

    return { elapsedMs: cappedElapsed, oreGained };
  }
}

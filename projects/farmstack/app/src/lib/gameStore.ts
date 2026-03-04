import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import type { GameState, PlotState, CropType, GoodType, ZoneId, ItemType } from "@/types/game";
import { CROPS, makePlot, isPlotReady } from "@/lib/crops";
import { RECIPES } from "@/lib/recipes";
import { generateDailyQuests, todayDateStr } from "@/lib/quests";
import { saveGame, loadGame } from "@/lib/storage";

const ZONE_DEFINITIONS = [
  { id: "starter" as ZoneId, name: "Starter Farm", unlocked: true, unlockMilestone: 0, plotCount: 16 },
  { id: "river" as ZoneId, name: "River Zone", unlocked: false, unlockMilestone: 30, plotCount: 16 },
  { id: "meadow" as ZoneId, name: "Meadow", unlocked: false, unlockMilestone: 80, plotCount: 16 },
];

const EMPTY_INVENTORY: Record<ItemType, number> = {
  tomato: 0, carrot: 0, wheat: 0, strawberry: 0, corn: 0,
  tomato_sauce: 0, berry_jam: 0, flour: 0, cornmeal: 0,
  carrot_soup: 0, bread: 0, strawberry_shortcake: 0, popcorn: 0,
};

const STARTER_SEEDS: Record<CropType, number> = {
  carrot: 5, tomato: 3, wheat: 3, strawberry: 2, corn: 2,
};

function xpToLevel(xp: number): number {
  return Math.floor(Math.sqrt(xp / 50)) + 1;
}

function makeInitialState(): GameState {
  const today = todayDateStr();
  return {
    farmName: "My Farm",
    coins: 100,
    xp: 0,
    level: 1,
    totalHarvested: 0,
    zones: ZONE_DEFINITIONS.map((z) => ({
      id: z.id,
      name: z.name,
      unlocked: z.unlocked,
      unlockMilestone: z.unlockMilestone,
      plots: Array.from({ length: z.plotCount }, (_, i) =>
        makePlot(`${z.id}-${i}`, z.id)
      ),
    })),
    inventory: { ...EMPTY_INVENTORY },
    seedStock: { ...STARTER_SEEDS },
    quests: generateDailyQuests(today),
    questDate: today,
    completedMilestones: [],
    ownedCosmetics: [],
    lastSavedAt: Date.now(),
    tutorialStep: 0,
    consentGiven: null,
  };
}

interface GameActions {
  // Farm actions
  plantCrop: (zoneId: ZoneId, plotId: string, crop: CropType) => boolean;
  harvestPlot: (zoneId: ZoneId, plotId: string) => { crop: CropType; coins: number; xp: number } | null;
  tickPlots: () => void; // update growing/ready statuses

  // Economy
  buySeed: (crop: CropType, qty: number) => boolean;
  craftGood: (goodId: GoodType) => boolean;
  sellItem: (item: ItemType, qty: number) => boolean;

  // Meta
  setFarmName: (name: string) => void;
  setConsent: (given: boolean) => void;
  completeTutorial: () => void;
  advanceTutorial: () => void;
  resetGame: () => void;

  // Internal
  _refreshQuests: () => void;
  _checkZoneUnlocks: () => void;
}

type GameStore = GameState & GameActions;

export const useGameStore = create<GameStore>()(
  subscribeWithSelector((set, get) => {
    const saved = loadGame();
    const initial = saved ?? makeInitialState();

    // Refresh quests if day has changed
    const today = todayDateStr();
    if (initial.questDate !== today) {
      initial.quests = generateDailyQuests(today);
      initial.questDate = today;
    }

    return {
      ...initial,

      plantCrop: (zoneId, plotId, crop) => {
        const state = get();
        const seeds = state.seedStock[crop];
        if (seeds <= 0) return false;

        const zone = state.zones.find((z) => z.id === zoneId);
        if (!zone) return false;
        const plot = zone.plots.find((p) => p.id === plotId);
        if (!plot || plot.status !== "empty") return false;

        const cropDef = CROPS[crop];
        const updatedPlot: PlotState = {
          ...plot,
          crop,
          plantedAt: Date.now(),
          growthDuration: cropDef.growthMs,
          status: "growing",
        };

        const newZones = state.zones.map((z) =>
          z.id === zoneId
            ? { ...z, plots: z.plots.map((p) => (p.id === plotId ? updatedPlot : p)) }
            : z
        );

        set({
          zones: newZones,
          seedStock: { ...state.seedStock, [crop]: seeds - 1 },
        });

        // Auto-save
        saveGame({ ...get() });
        return true;
      },

      harvestPlot: (zoneId, plotId) => {
        const state = get();
        const zone = state.zones.find((z) => z.id === zoneId);
        if (!zone) return null;
        const plot = zone.plots.find((p) => p.id === plotId);
        if (!plot || plot.status !== "ready" || !plot.crop) return null;

        const crop = plot.crop;
        const cropDef = CROPS[crop];

        const emptyPlot: PlotState = {
          ...plot,
          crop: null,
          plantedAt: null,
          growthDuration: 0,
          status: "empty",
        };

        const newInventory = { ...state.inventory, [crop]: (state.inventory[crop] ?? 0) + 1 };
        const newTotalHarvested = state.totalHarvested + 1;
        const newXp = state.xp + cropDef.xpGain;
        const newLevel = xpToLevel(newXp);

        const newZones = state.zones.map((z) =>
          z.id === zoneId
            ? { ...z, plots: z.plots.map((p) => (p.id === plotId ? emptyPlot : p)) }
            : z
        );

        // Update quests
        const newQuests = state.quests.map((q) => {
          if (q.completed || q.type !== "harvest" || q.targetItem !== crop) return q;
          const newCount = q.currentCount + 1;
          return { ...q, currentCount: newCount, completed: newCount >= q.targetCount };
        });

        // Collect quest rewards
        let bonusCoins = 0;
        let bonusXp = 0;
        newQuests.forEach((q, i) => {
          if (q.completed && !state.quests[i]?.completed) {
            bonusCoins += q.reward.coins;
            bonusXp += q.reward.xp;
          }
        });

        set({
          zones: newZones,
          inventory: newInventory,
          totalHarvested: newTotalHarvested,
          xp: newXp + bonusXp,
          level: newLevel,
          quests: newQuests,
        });

        get()._checkZoneUnlocks();
        saveGame({ ...get() });

        return { crop, coins: 0, xp: cropDef.xpGain };
      },

      tickPlots: () => {
        const state = get();
        let changed = false;
        const newZones = state.zones.map((zone) => {
          if (!zone.unlocked) return zone;
          const newPlots = zone.plots.map((plot) => {
            if (plot.status !== "growing" || !plot.plantedAt) return plot;
            if (isPlotReady(plot)) {
              changed = true;
              return { ...plot, status: "ready" as const };
            }
            return plot;
          });
          return { ...zone, plots: newPlots };
        });
        if (changed) set({ zones: newZones });
      },

      buySeed: (crop, qty) => {
        const state = get();
        const cost = CROPS[crop].seedCost * qty;
        if (state.coins < cost) return false;
        set({
          coins: state.coins - cost,
          seedStock: { ...state.seedStock, [crop]: (state.seedStock[crop] ?? 0) + qty },
        });
        saveGame({ ...get() });
        return true;
      },

      craftGood: (goodId) => {
        const state = get();
        const recipe = RECIPES[goodId];
        if (!recipe) return false;

        // Check ingredients
        for (const [crop, qty] of Object.entries(recipe.ingredients)) {
          const have = state.inventory[crop as ItemType] ?? 0;
          if (have < (qty ?? 0)) return false;
        }

        // Deduct ingredients
        const newInventory = { ...state.inventory };
        for (const [crop, qty] of Object.entries(recipe.ingredients)) {
          newInventory[crop as ItemType] = (newInventory[crop as ItemType] ?? 0) - (qty ?? 0);
        }
        newInventory[goodId] = (newInventory[goodId] ?? 0) + recipe.outputCount;

        const newXp = state.xp + recipe.xpGain;

        // Update quests
        const newQuests = state.quests.map((q) => {
          if (q.completed || q.type !== "craft" || q.targetItem !== goodId) return q;
          const newCount = q.currentCount + recipe.outputCount;
          return { ...q, currentCount: newCount, completed: newCount >= q.targetCount };
        });

        set({
          inventory: newInventory,
          xp: newXp,
          level: xpToLevel(newXp),
          quests: newQuests,
        });
        saveGame({ ...get() });
        return true;
      },

      sellItem: (item, qty) => {
        const state = get();
        const have = state.inventory[item] ?? 0;
        if (have < qty) return false;

        // Get sell value (from crops or recipes)
        let sellValue = 0;
        if (item in CROPS) {
          sellValue = CROPS[item as CropType].harvestValue;
        } else if (item in RECIPES) {
          sellValue = RECIPES[item as GoodType].sellValue;
        }

        const earned = sellValue * qty;
        const newInventory = { ...state.inventory, [item]: have - qty };

        // Update sell quests
        const newQuests = state.quests.map((q) => {
          if (q.completed || q.type !== "sell" || q.targetItem !== item) return q;
          const newCount = q.currentCount + qty;
          return { ...q, currentCount: newCount, completed: newCount >= q.targetCount };
        });

        set({
          coins: state.coins + earned,
          inventory: newInventory,
          quests: newQuests,
        });
        saveGame({ ...get() });
        return true;
      },

      setFarmName: (name) => {
        set({ farmName: name });
        saveGame({ ...get() });
      },

      setConsent: (given) => {
        set({ consentGiven: given });
        saveGame({ ...get() });
      },

      completeTutorial: () => {
        set({ tutorialStep: -1 });
        saveGame({ ...get() });
      },

      advanceTutorial: () => {
        const state = get();
        if (state.tutorialStep >= 0) {
          set({ tutorialStep: state.tutorialStep + 1 });
        }
      },

      resetGame: () => {
        const fresh = makeInitialState();
        set(fresh);
        saveGame(fresh);
      },

      _refreshQuests: () => {
        const today = todayDateStr();
        const state = get();
        if (state.questDate !== today) {
          set({ quests: generateDailyQuests(today), questDate: today });
        }
      },

      _checkZoneUnlocks: () => {
        const state = get();
        const newZones = state.zones.map((zone) => {
          if (zone.unlocked) return zone;
          if (state.totalHarvested >= zone.unlockMilestone) {
            return { ...zone, unlocked: true };
          }
          return zone;
        });
        set({ zones: newZones });
      },
    };
  })
);

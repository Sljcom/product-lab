import type { CropType, GoodType, QuestState } from "@/types/game";

// Seeded random for deterministic daily quests
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function dateToSeed(dateStr: string): number {
  return dateStr.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
}

type QuestTemplate = {
  type: "harvest" | "craft" | "sell";
  targetItem: string;
  targetCount: number;
  descriptionFn: (count: number, item: string) => string;
  reward: { coins: number; xp: number };
};

const HARVEST_TEMPLATES: QuestTemplate[] = [
  {
    type: "harvest",
    targetItem: "carrot",
    targetCount: 5,
    descriptionFn: (n, item) => `Harvest ${n} ${item}s`,
    reward: { coins: 30, xp: 20 },
  },
  {
    type: "harvest",
    targetItem: "tomato",
    targetCount: 4,
    descriptionFn: (n, item) => `Harvest ${n} ${item}s`,
    reward: { coins: 40, xp: 25 },
  },
  {
    type: "harvest",
    targetItem: "wheat",
    targetCount: 5,
    descriptionFn: (n, item) => `Harvest ${n} bundles of ${item}`,
    reward: { coins: 35, xp: 22 },
  },
  {
    type: "harvest",
    targetItem: "strawberry",
    targetCount: 3,
    descriptionFn: (n, item) => `Harvest ${n} ${item} patches`,
    reward: { coins: 50, xp: 30 },
  },
  {
    type: "harvest",
    targetItem: "corn",
    targetCount: 4,
    descriptionFn: (n, item) => `Harvest ${n} ears of ${item}`,
    reward: { coins: 45, xp: 28 },
  },
];

const CRAFT_TEMPLATES: QuestTemplate[] = [
  {
    type: "craft",
    targetItem: "tomato_sauce",
    targetCount: 2,
    descriptionFn: (n, _item) => `Craft ${n} Tomato Sauce jars`,
    reward: { coins: 60, xp: 35 },
  },
  {
    type: "craft",
    targetItem: "flour",
    targetCount: 2,
    descriptionFn: (n, _item) => `Mill ${n} bags of Flour`,
    reward: { coins: 40, xp: 25 },
  },
  {
    type: "craft",
    targetItem: "berry_jam",
    targetCount: 1,
    descriptionFn: (_n, _item) => `Craft a jar of Berry Jam`,
    reward: { coins: 75, xp: 40 },
  },
  {
    type: "craft",
    targetItem: "bread",
    targetCount: 1,
    descriptionFn: (_n, _item) => `Bake a loaf of Artisan Bread`,
    reward: { coins: 55, xp: 30 },
  },
];

export function generateDailyQuests(dateStr: string): QuestState[] {
  const rand = seededRandom(dateToSeed(dateStr));
  const allTemplates = [...HARVEST_TEMPLATES, ...CRAFT_TEMPLATES];
  const shuffled = [...allTemplates].sort(() => rand() - 0.5);
  const selected = shuffled.slice(0, 3);

  return selected.map((t, i): QuestState => ({
    id: `quest-${dateStr}-${i}`,
    description: t.descriptionFn(t.targetCount, t.targetItem),
    type: t.type,
    targetItem: t.targetItem,
    targetCount: t.targetCount,
    currentCount: 0,
    completed: false,
    reward: t.reward,
  }));
}

export function todayDateStr(): string {
  return new Date().toISOString().split("T")[0] ?? "";
}

export type { QuestTemplate };

// Make sure harvest & craft types are used to prevent "unused" errors
const _cropType: CropType = "carrot";
const _goodType: GoodType = "flour";
void _cropType;
void _goodType;

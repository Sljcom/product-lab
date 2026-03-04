import type { CropType, GoodType } from "@/types/game";

export interface RecipeDefinition {
  id: GoodType;
  name: string;
  ingredients: Partial<Record<CropType, number>>;
  outputCount: number;
  sellValue: number;
  xpGain: number;
  craftTimeMs: number;
}

export const RECIPES: Record<GoodType, RecipeDefinition> = {
  tomato_sauce: {
    id: "tomato_sauce",
    name: "Tomato Sauce",
    ingredients: { tomato: 3 },
    outputCount: 1,
    sellValue: 50,
    xpGain: 20,
    craftTimeMs: 0,
  },
  berry_jam: {
    id: "berry_jam",
    name: "Berry Jam",
    ingredients: { strawberry: 4 },
    outputCount: 1,
    sellValue: 80,
    xpGain: 30,
    craftTimeMs: 0,
  },
  flour: {
    id: "flour",
    name: "Flour",
    ingredients: { wheat: 3 },
    outputCount: 2,
    sellValue: 25,
    xpGain: 12,
    craftTimeMs: 0,
  },
  cornmeal: {
    id: "cornmeal",
    name: "Cornmeal",
    ingredients: { corn: 3 },
    outputCount: 2,
    sellValue: 30,
    xpGain: 15,
    craftTimeMs: 0,
  },
  carrot_soup: {
    id: "carrot_soup",
    name: "Carrot Soup",
    ingredients: { carrot: 4 },
    outputCount: 1,
    sellValue: 40,
    xpGain: 18,
    craftTimeMs: 0,
  },
  bread: {
    id: "bread",
    name: "Artisan Bread",
    ingredients: { wheat: 4 },
    outputCount: 1,
    sellValue: 55,
    xpGain: 25,
    craftTimeMs: 0,
  },
  strawberry_shortcake: {
    id: "strawberry_shortcake",
    name: "Strawberry Shortcake",
    ingredients: { strawberry: 3, wheat: 2 },
    outputCount: 1,
    sellValue: 110,
    xpGain: 45,
    craftTimeMs: 0,
  },
  popcorn: {
    id: "popcorn",
    name: "Popcorn",
    ingredients: { corn: 2 },
    outputCount: 2,
    sellValue: 20,
    xpGain: 10,
    craftTimeMs: 0,
  },
};

export const RECIPE_ORDER: GoodType[] = [
  "carrot_soup",
  "tomato_sauce",
  "flour",
  "bread",
  "cornmeal",
  "popcorn",
  "berry_jam",
  "strawberry_shortcake",
];

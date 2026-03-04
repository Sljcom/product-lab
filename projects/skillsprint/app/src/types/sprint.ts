export type SprintCategory =
  | "finance"
  | "cooking"
  | "home-repair"
  | "car-care"
  | "health"
  | "social-skills";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type CardType = "learn" | "quiz";

export interface SprintCard {
  id: string;
  order: number;
  type: CardType;
  front: string;
  back: string;
  image_url?: string;
  quiz_options?: string[];
  quiz_answer?: number;
}

export interface Sprint {
  id: string;
  title: string;
  description: string;
  category: SprintCategory;
  difficulty: Difficulty;
  estimated_weeks: number;
  cards: SprintCard[];
  rating_avg: number;
  rating_count: number;
  is_published: boolean;
  created_at: string;
}

export const CATEGORY_META: Record<
  SprintCategory,
  { label: string; icon: string; color: string }
> = {
  finance: { label: "Finance", icon: "DollarSign", color: "text-emerald-600" },
  cooking: { label: "Cooking", icon: "ChefHat", color: "text-orange-600" },
  "home-repair": {
    label: "Home Repair",
    icon: "Wrench",
    color: "text-blue-600",
  },
  "car-care": { label: "Car Care", icon: "Car", color: "text-red-600" },
  health: {
    label: "Health & First Aid",
    icon: "Heart",
    color: "text-pink-600",
  },
  "social-skills": {
    label: "Social Skills",
    icon: "Users",
    color: "text-violet-600",
  },
};

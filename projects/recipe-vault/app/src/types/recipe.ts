export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  scalable: boolean;
}

export interface InstructionStep {
  id: string;
  stepNumber: number;
  text: string;
}

export type RecipeTag = 'vegan' | 'vegetarian' | 'gluten-free' | 'dairy-free' | 'quick' | 'kid-friendly';

export interface Recipe {
  id: string;
  userId?: string;
  title: string;
  description?: string;
  servings: number;
  prepMinutes?: number;
  cookMinutes?: number;
  ingredients: Ingredient[];
  instructions: InstructionStep[];
  tags: RecipeTag[];
  coverPhotoUrl?: string;
  isPublic: boolean;
  publicSlug?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface RecipeFormData {
  title: string;
  description: string;
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  ingredients: Ingredient[];
  instructions: InstructionStep[];
  tags: RecipeTag[];
  coverPhotoUrl?: string;
}

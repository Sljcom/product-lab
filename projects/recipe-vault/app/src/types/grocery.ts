export type GroceryCategory = 'produce' | 'dairy' | 'meat' | 'pantry' | 'frozen' | 'other';

export interface GroceryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: GroceryCategory;
  checked: boolean;
  fromRecipeId?: string;
}

export interface GroceryList {
  id: string;
  userId?: string;
  weekStart: Date | string;
  items: GroceryItem[];
  createdAt: Date | string;
  updatedAt: Date | string;
}

export const GROCERY_CATEGORIES: GroceryCategory[] = ['produce', 'dairy', 'meat', 'pantry', 'frozen', 'other'];

export const CATEGORY_LABELS: Record<GroceryCategory, string> = {
  produce: 'Produce',
  dairy: 'Dairy & Cheese',
  meat: 'Meat & Seafood',
  pantry: 'Pantry & Spices',
  frozen: 'Frozen',
  other: 'Other',
};

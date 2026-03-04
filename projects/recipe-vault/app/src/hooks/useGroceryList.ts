import { useState, useCallback } from 'react';
import type { GroceryList, GroceryItem, GroceryCategory } from '../types/grocery';
import { GROCERY_CATEGORIES } from '../types/grocery';
import type { Recipe } from '../types/recipe';
import { generateId } from '../lib/utils';

export function useGroceryList() {
  const [groceryList, setGroceryList] = useState<GroceryList | null>(null);

  const generateFromMeals = useCallback((recipes: Recipe[], weekStart: Date) => {
    const items: GroceryItem[] = [];
    const itemMap = new Map<string, GroceryItem>();

    for (const recipe of recipes) {
      for (const ingredient of recipe.ingredients) {
        const key = `${ingredient.name.toLowerCase()}-${ingredient.unit}`;

        if (itemMap.has(key)) {
          const existing = itemMap.get(key)!;
          existing.quantity += ingredient.quantity;
        } else {
          const item: GroceryItem = {
            id: generateId(),
            name: ingredient.name,
            quantity: ingredient.quantity,
            unit: ingredient.unit,
            category: categorizeIngredient(ingredient.name),
            checked: false,
            fromRecipeId: recipe.id,
          };
          itemMap.set(key, item);
          items.push(item);
        }
      }
    }

    const newList: GroceryList = {
      id: generateId(),
      weekStart,
      items: items.sort((a, b) => {
        const catOrder = GROCERY_CATEGORIES.indexOf(a.category) - GROCERY_CATEGORIES.indexOf(b.category);
        return catOrder !== 0 ? catOrder : a.name.localeCompare(b.name);
      }),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setGroceryList(newList);
    return newList;
  }, []);

  const toggleItem = useCallback((id: string) => {
    setGroceryList((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        items: prev.items.map((item) =>
          item.id === id ? { ...item, checked: !item.checked } : item
        ),
        updatedAt: new Date(),
      };
    });
  }, []);

  const addItem = useCallback((name: string, quantity: number, unit: string) => {
    setGroceryList((prev) => {
      if (!prev) return null;
      const newItem: GroceryItem = {
        id: generateId(),
        name,
        quantity,
        unit,
        category: categorizeIngredient(name),
        checked: false,
      };
      return {
        ...prev,
        items: [...prev.items, newItem],
        updatedAt: new Date(),
      };
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setGroceryList((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        items: prev.items.filter((item) => item.id !== id),
        updatedAt: new Date(),
      };
    });
  }, []);

  const clearChecked = useCallback(() => {
    setGroceryList((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        items: prev.items.filter((item) => !item.checked),
        updatedAt: new Date(),
      };
    });
  }, []);

  return {
    groceryList,
    generateFromMeals,
    toggleItem,
    addItem,
    removeItem,
    clearChecked,
  };
}

function categorizeIngredient(name: string): GroceryCategory {
  const lower = name.toLowerCase();

  if (
    lower.includes('milk') ||
    lower.includes('cheese') ||
    lower.includes('yogurt') ||
    lower.includes('cream') ||
    lower.includes('butter')
  ) {
    return 'dairy';
  }

  if (
    lower.includes('meat') ||
    lower.includes('beef') ||
    lower.includes('chicken') ||
    lower.includes('fish') ||
    lower.includes('salmon') ||
    lower.includes('shrimp') ||
    lower.includes('pork')
  ) {
    return 'meat';
  }

  if (
    lower.includes('frozen') ||
    lower.includes('ice') ||
    lower.includes('vegetable') ||
    lower.includes('pea')
  ) {
    return 'frozen';
  }

  if (
    lower.includes('flour') ||
    lower.includes('sugar') ||
    lower.includes('salt') ||
    lower.includes('spice') ||
    lower.includes('oil') ||
    lower.includes('rice') ||
    lower.includes('pasta')
  ) {
    return 'pantry';
  }

  if (
    lower.includes('apple') ||
    lower.includes('banana') ||
    lower.includes('lettuce') ||
    lower.includes('tomato') ||
    lower.includes('carrot') ||
    lower.includes('broccoli') ||
    lower.includes('onion') ||
    lower.includes('garlic') ||
    lower.includes('potato')
  ) {
    return 'produce';
  }

  return 'other';
}

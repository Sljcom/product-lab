import { useState, useCallback, useEffect } from 'react';
import type { Recipe, RecipeTag } from '../types/recipe';
import { useAuthStore } from '../store/authStore';
import * as db from '../lib/db';
import { generateId } from '../lib/utils';

interface UseRecipesState {
  recipes: Recipe[];
  filteredRecipes: Recipe[];
  searchQuery: string;
  selectedTags: RecipeTag[];
  isLoading: boolean;
  error: string | null;
}

export function useRecipes() {
  const authStore = useAuthStore();
  const [state, setState] = useState<UseRecipesState>({
    recipes: [],
    filteredRecipes: [],
    searchQuery: '',
    selectedTags: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    loadRecipes();
  }, [authStore.user?.id]);

  const loadRecipes = useCallback(async () => {
    try {
      setState((s) => ({ ...s, isLoading: true, error: null }));
      let recipes: Recipe[] = [];

      if (authStore.isGuest) {
        recipes = await db.getAllRecipes();
      } else if (authStore.user?.id) {
        recipes = await db.getAllUserRecipes(authStore.user.id);
      }

      setState((s) => ({
        ...s,
        recipes,
        filteredRecipes: recipes,
        isLoading: false,
      }));
    } catch (err) {
      setState((s) => ({
        ...s,
        error: err instanceof Error ? err.message : 'Failed to load recipes',
        isLoading: false,
      }));
    }
  }, [authStore.isGuest, authStore.user?.id]);

  const addRecipe = useCallback(
    async (recipe: Omit<Recipe, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
      const newRecipe: Recipe = {
        ...recipe,
        id: generateId(),
        userId: authStore.user?.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      try {
        await db.saveRecipe(newRecipe);
        setState((s) => ({
          ...s,
          recipes: [...s.recipes, newRecipe],
          filteredRecipes: [...s.filteredRecipes, newRecipe],
        }));
        return newRecipe;
      } catch (err) {
        setState((s) => ({
          ...s,
          error: err instanceof Error ? err.message : 'Failed to add recipe',
        }));
        throw err;
      }
    },
    [authStore.user?.id]
  );

  const updateRecipe = useCallback(async (id: string, updates: Partial<Recipe>) => {
    try {
      const recipe = await db.getRecipe(id);
      if (!recipe) throw new Error('Recipe not found');

      const updated: Recipe = {
        ...recipe,
        ...updates,
        updatedAt: new Date(),
      };

      await db.saveRecipe(updated);
      setState((s) => ({
        ...s,
        recipes: s.recipes.map((r) => (r.id === id ? updated : r)),
        filteredRecipes: s.filteredRecipes.map((r) => (r.id === id ? updated : r)),
      }));
      return updated;
    } catch (err) {
      setState((s) => ({
        ...s,
        error: err instanceof Error ? err.message : 'Failed to update recipe',
      }));
      throw err;
    }
  }, []);

  const deleteRecipe = useCallback(async (id: string) => {
    try {
      await db.deleteRecipe(id);
      setState((s) => ({
        ...s,
        recipes: s.recipes.filter((r) => r.id !== id),
        filteredRecipes: s.filteredRecipes.filter((r) => r.id !== id),
      }));
    } catch (err) {
      setState((s) => ({
        ...s,
        error: err instanceof Error ? err.message : 'Failed to delete recipe',
      }));
      throw err;
    }
  }, []);

  const search = useCallback((query: string, tags: RecipeTag[] = []) => {
    setState((s) => {
      const filtered = s.recipes.filter((recipe) => {
        const matchesQuery =
          !query ||
          recipe.title.toLowerCase().includes(query.toLowerCase()) ||
          recipe.description?.toLowerCase().includes(query.toLowerCase()) ||
          recipe.ingredients.some((ing) => ing.name.toLowerCase().includes(query.toLowerCase()));

        const matchesTags = tags.length === 0 || tags.every((tag) => recipe.tags.includes(tag));

        return matchesQuery && matchesTags;
      });

      return {
        ...s,
        searchQuery: query,
        selectedTags: tags,
        filteredRecipes: filtered,
      };
    });
  }, []);

  return {
    ...state,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    search,
    reload: loadRecipes,
  };
}

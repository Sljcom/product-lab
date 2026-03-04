import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, SearchX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { useRecipes } from '@/hooks/useRecipes';
import { useUIStore } from '@/store/uiStore';
import { RecipeCard } from '@/features/recipes/RecipeCard';
import { RecipeSearch } from '@/features/recipes/RecipeSearch';
import { TagFilter } from '@/features/recipes/TagFilter';
import { Button } from '@/components/ui/Button';
import { RecipeCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyRecipeIllustration } from '@/components/illustrations/EmptyRecipeIllustration';

export function RecipeLibrary() {
  const { recipes, isLoading } = useRecipes();
  const searchQuery = useUIStore((s) => s.searchQuery);
  const activeFilters = useUIStore((s) => s.activeFilters);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        recipe.title.toLowerCase().includes(query) ||
        recipe.description?.toLowerCase().includes(query) ||
        recipe.ingredients.some((ing) =>
          ing.name.toLowerCase().includes(query),
        );

      const matchesTags =
        activeFilters.length === 0 ||
        activeFilters.every((tag) => recipe.tags.includes(tag));

      return matchesQuery && matchesTags;
    });
  }, [recipes, searchQuery, activeFilters]);

  const hasRecipes = recipes.length > 0;
  const hasResults = filteredRecipes.length > 0;
  const isFiltering = searchQuery.length > 0 || activeFilters.length > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif font-semibold text-3xl text-brand-text">
          My Recipes
        </h1>
        <Link to="/recipes/new">
          <Button variant="primary" size="md">
            <Plus size={18} aria-hidden="true" />
            Add Recipe
          </Button>
        </Link>
      </div>

      {/* Search + filters */}
      {hasRecipes && (
        <div className="space-y-3">
          <RecipeSearch />
          <TagFilter />
        </div>
      )}

      {/* Loading skeletons */}
      {isLoading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Empty state — no recipes at all */}
      {!isLoading && !hasRecipes && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <EmptyRecipeIllustration className="w-48 h-48 mb-6" />
          <h2 className="font-serif font-semibold text-xl text-brand-text mb-2">
            Your cookbook is empty
          </h2>
          <p className="text-brand-text-secondary text-sm max-w-sm mb-6">
            Start building your recipe collection. Add your favorite dishes and
            keep them organized in one place.
          </p>
          <Link to="/recipes/new">
            <Button variant="primary" size="lg">
              <Plus size={18} aria-hidden="true" />
              Add Your First Recipe
            </Button>
          </Link>
        </div>
      )}

      {/* No search/filter results */}
      {!isLoading && hasRecipes && !hasResults && isFiltering && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <SearchX
            size={48}
            className="text-brand-text-muted mb-4"
            aria-hidden="true"
          />
          <h2 className="font-serif font-semibold text-lg text-brand-text mb-1">
            No recipes match your search
          </h2>
          <p className="text-brand-text-secondary text-sm">
            Try adjusting your search terms or clearing the filters.
          </p>
        </div>
      )}

      {/* Recipe grid */}
      {!isLoading && hasResults && (
        <motion.div
          className={clsx(
            'grid gap-4',
            'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
          )}
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredRecipes.map((recipe, index) => (
              <motion.div
                key={recipe.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: index * 0.04, duration: 0.3 },
                }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              >
                <RecipeCard recipe={recipe} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

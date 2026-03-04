import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Clock, Users, Pencil, Trash2, ArrowLeft, ChefHat } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import type { Recipe } from '@/types/recipe';
import { useRecipes } from '@/hooks/useRecipes';
import { formatTime } from '@/lib/utils';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { ServingAdjuster } from '@/features/recipes/ServingAdjuster';
import { IngredientList } from '@/features/recipes/IngredientList';
import * as db from '@/lib/db';

export function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { deleteRecipe } = useRecipes();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [currentServings, setCurrentServings] = useState(4);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (!id) return;

    setIsLoading(true);
    setLoadError(null);
    db.getRecipe(id)
      .then((found) => {
        if (found) {
          setRecipe(found);
          setCurrentServings(found.servings);
        }
      })
      .catch((err) => {
        setLoadError(err instanceof Error ? err.message : 'Failed to load recipe');
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleDelete = useCallback(async () => {
    if (!id) return;
    try {
      await deleteRecipe(id);
      navigate('/recipes', { replace: true });
    } catch {
      // Error is handled by the hook
    }
  }, [id, deleteRecipe, navigate]);

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="w-full h-[40vh] rounded-xl" />
        <div className="space-y-3 max-w-3xl mx-auto">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  // Error state
  if (loadError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <ChefHat size={48} className="text-brand-text-muted mb-4" aria-hidden="true" />
        <h2 className="font-serif font-semibold text-xl text-brand-text mb-2">
          Something went wrong
        </h2>
        <p className="text-brand-text-secondary text-sm mb-6">
          {loadError}
        </p>
        <Link to="/recipes">
          <Button variant="secondary">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to recipes
          </Button>
        </Link>
      </div>
    );
  }

  // Not found
  if (!recipe) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <ChefHat size={48} className="text-brand-text-muted mb-4" aria-hidden="true" />
        <h2 className="font-serif font-semibold text-xl text-brand-text mb-2">
          Recipe not found
        </h2>
        <p className="text-brand-text-secondary text-sm mb-6">
          This recipe may have been deleted or does not exist.
        </p>
        <Link to="/recipes">
          <Button variant="secondary">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to recipes
          </Button>
        </Link>
      </div>
    );
  }

  const totalTime = (recipe.prepMinutes ?? 0) + (recipe.cookMinutes ?? 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Back button */}
      <Link
        to="/recipes"
        className="inline-flex items-center gap-1.5 text-sm font-sans text-brand-text-secondary hover:text-brand-text transition-colors mb-4"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        All recipes
      </Link>

      {/* Hero image */}
      <div className="relative w-full h-[40vh] min-h-[240px] max-h-[480px] rounded-xl overflow-hidden mb-6">
        {recipe.coverPhotoUrl ? (
          <img
            src={recipe.coverPhotoUrl}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className={clsx(
              'w-full h-full flex items-center justify-center',
              'bg-gradient-to-br from-orange-100 via-amber-50 to-brand-accent-light',
            )}
          >
            <ChefHat size={64} className="text-brand-accent/30" aria-hidden="true" />
          </div>
        )}
        {/* Bottom gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-bg/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Title */}
        <h1 className="font-serif font-semibold text-3xl text-brand-text">
          {recipe.title}
        </h1>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-brand-text-secondary">
          {recipe.prepMinutes != null && recipe.prepMinutes > 0 && (
            <div className="flex items-center gap-1.5">
              <Clock size={16} aria-hidden="true" />
              <span>Prep {formatTime(recipe.prepMinutes)}</span>
            </div>
          )}
          {recipe.cookMinutes != null && recipe.cookMinutes > 0 && (
            <div className="flex items-center gap-1.5">
              <Clock size={16} aria-hidden="true" />
              <span>Cook {formatTime(recipe.cookMinutes)}</span>
            </div>
          )}
          {totalTime > 0 && (
            <div className="flex items-center gap-1.5 font-medium text-brand-text">
              <Clock size={16} aria-hidden="true" />
              <span>Total {formatTime(totalTime)}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Users size={16} aria-hidden="true" />
            <span>{recipe.servings} servings</span>
          </div>
          {recipe.tags.length > 0 && (
            <div className="flex items-center gap-1.5">
              {recipe.tags.map((tag) => (
                <Tag key={tag} tag={tag} size="sm" />
              ))}
            </div>
          )}
        </div>

        {/* Description */}
        {recipe.description && (
          <p className="text-brand-text-secondary font-sans leading-relaxed">
            {recipe.description}
          </p>
        )}

        {/* Serving adjuster */}
        <div className="flex items-center gap-4">
          <span className="font-sans text-sm font-medium text-brand-text">
            Servings
          </span>
          <ServingAdjuster
            servings={currentServings}
            onChange={setCurrentServings}
          />
        </div>

        {/* Ingredients */}
        {recipe.ingredients.length > 0 && (
          <section>
            <h2 className="font-serif font-semibold text-xl text-brand-text mb-4">
              Ingredients
            </h2>
            <IngredientList
              ingredients={recipe.ingredients}
              originalServings={recipe.servings}
              currentServings={currentServings}
            />
          </section>
        )}

        {/* Instructions */}
        {recipe.instructions.length > 0 && (
          <section>
            <h2 className="font-serif font-semibold text-xl text-brand-text mb-4">
              Instructions
            </h2>
            <ol className="space-y-4">
              {recipe.instructions
                .sort((a, b) => a.stepNumber - b.stepNumber)
                .map((step) => (
                  <li key={step.id} className="flex gap-4">
                    <span
                      className={clsx(
                        'flex-shrink-0 flex items-center justify-center',
                        'w-7 h-7 rounded-full bg-brand-accent text-white',
                        'font-sans font-semibold text-sm',
                      )}
                    >
                      {step.stepNumber}
                    </span>
                    <p className="font-sans text-brand-text leading-relaxed pt-0.5">
                      {step.text}
                    </p>
                  </li>
                ))}
            </ol>
          </section>
        )}

        {/* Action bar */}
        <div className="flex items-center gap-3 pt-4 border-t border-brand-border">
          <Link to={`/recipes/${recipe.id}/edit`}>
            <Button variant="secondary">
              <Pencil size={16} aria-hidden="true" />
              Edit
            </Button>
          </Link>
          <Button
            variant="danger"
            onClick={() => setShowDeleteConfirm(true)}
          >
            <Trash2 size={16} aria-hidden="true" />
            Delete
          </Button>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.15 }}
            className="bg-brand-surface rounded-xl shadow-lg border border-brand-border p-6 mx-4 max-w-sm w-full"
          >
            <h3
              id="delete-dialog-title"
              className="font-serif font-semibold text-lg text-brand-text mb-2"
            >
              Delete recipe?
            </h3>
            <p className="text-sm text-brand-text-secondary mb-6">
              Are you sure you want to delete &ldquo;{recipe.title}&rdquo;? This
              action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3">
              <Button
                variant="ghost"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDelete}>
                <Trash2 size={16} aria-hidden="true" />
                Delete
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

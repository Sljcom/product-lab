import { Link } from 'react-router-dom';
import { Clock, Users, ChefHat } from 'lucide-react';
import clsx from 'clsx';
import type { Recipe } from '@/types/recipe';
import { Tag } from '@/components/ui/Tag';
import { formatTime } from '@/lib/utils';
import { Card } from '@/components/ui/Card';

interface RecipeCardProps {
  recipe: Recipe;
  onClick?: () => void;
}

export function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  const totalTime = (recipe.prepMinutes ?? 0) + (recipe.cookMinutes ?? 0);

  return (
    <Link
      to={`/recipes/${recipe.id}`}
      onClick={onClick}
      className="block focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 rounded-xl"
    >
      <Card hover className="h-full group">
        {/* Cover image — 16:9 aspect ratio */}
        <div className="relative aspect-video overflow-hidden rounded-t-lg">
          {recipe.coverPhotoUrl ? (
            <img
              src={recipe.coverPhotoUrl}
              alt={recipe.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div
              className={clsx(
                'w-full h-full flex items-center justify-center',
                'bg-gradient-to-br from-orange-100 via-amber-50 to-brand-accent-light',
              )}
            >
              <ChefHat
                size={40}
                className="text-brand-accent/40"
                aria-hidden="true"
              />
            </div>
          )}
        </div>

        {/* Card body */}
        <div className="p-4">
          <h3 className="font-serif font-semibold text-lg text-brand-text line-clamp-2 mb-2 group-hover:text-brand-accent transition-colors duration-200">
            {recipe.title}
          </h3>

          {/* Meta row */}
          <div className="flex items-center gap-4 text-sm text-brand-text-secondary mb-3">
            {totalTime > 0 && (
              <div className="flex items-center gap-1">
                <Clock size={14} aria-hidden="true" />
                <span>{formatTime(totalTime)}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Users size={14} aria-hidden="true" />
              <span>{recipe.servings}</span>
            </div>
          </div>

          {/* Tags — max 2 */}
          {recipe.tags.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {recipe.tags.slice(0, 2).map((tag) => (
                <Tag key={tag} tag={tag} size="sm" />
              ))}
              {recipe.tags.length > 2 && (
                <span className="text-[10px] font-sans text-brand-text-muted">
                  +{recipe.tags.length - 2}
                </span>
              )}
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}

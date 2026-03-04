import type { RecipeTag } from '@/types/recipe';
import clsx from 'clsx';

interface TagProps {
  tag: RecipeTag;
  size?: 'sm' | 'md';
  className?: string;
}

const TAG_STYLES: Record<RecipeTag, string> = {
  vegan: 'bg-green-50 text-green-800',
  vegetarian: 'bg-emerald-50 text-emerald-700',
  'gluten-free': 'bg-violet-50 text-violet-800',
  'dairy-free': 'bg-sky-50 text-sky-800',
  quick: 'bg-amber-50 text-amber-800',
  'kid-friendly': 'bg-pink-50 text-pink-800',
};

const TAG_LABELS: Record<RecipeTag, string> = {
  vegan: 'Vegan',
  vegetarian: 'Vegetarian',
  'gluten-free': 'Gluten-Free',
  'dairy-free': 'Dairy-Free',
  quick: 'Quick',
  'kid-friendly': 'Kid-Friendly',
};

export function Tag({ tag, size = 'md', className }: TagProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full font-sans font-medium leading-none',
        size === 'sm' && 'px-2 py-0.5 text-[10px]',
        size === 'md' && 'px-2.5 py-1 text-xs',
        TAG_STYLES[tag],
        className
      )}
    >
      {TAG_LABELS[tag]}
    </span>
  );
}

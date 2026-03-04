import clsx from 'clsx';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx('animate-pulse rounded bg-brand-elevated', className)}
      aria-hidden="true"
    />
  );
}

export function RecipeCardSkeleton() {
  return (
    <div className="bg-brand-surface rounded-xl border border-brand-border shadow-card overflow-hidden">
      {/* Image area */}
      <div className="w-full h-48 animate-pulse bg-brand-elevated" />

      {/* Content area */}
      <div className="p-4 space-y-3">
        {/* Title line */}
        <div className="h-5 w-3/4 animate-pulse rounded bg-brand-elevated" />
        {/* Description line */}
        <div className="h-4 w-full animate-pulse rounded bg-brand-elevated" />
        {/* Tags row */}
        <div className="flex gap-2 pt-1">
          <div className="h-5 w-14 animate-pulse rounded-full bg-brand-elevated" />
          <div className="h-5 w-16 animate-pulse rounded-full bg-brand-elevated" />
        </div>
      </div>
    </div>
  );
}

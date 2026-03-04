import { clsx } from 'clsx';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx(
        'animate-pulse bg-slate rounded-md',
        className,
      )}
    />
  );
}

export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div className="bg-slate-deep border border-mist rounded-card p-6 space-y-3">
      <Skeleton className="h-5 w-2/5" />
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={clsx('h-4', i === lines - 1 ? 'w-3/5' : 'w-full')}
        />
      ))}
    </div>
  );
}

export function SkeletonLeaderboardRow() {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-mist/50">
      <Skeleton className="h-5 w-8" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-5 w-16 ml-auto" />
      <Skeleton className="h-5 w-12" />
    </div>
  );
}

// Alias used in some pages
export const LeaderboardRowSkeleton = SkeletonLeaderboardRow

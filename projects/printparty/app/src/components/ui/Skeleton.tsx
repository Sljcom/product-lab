import { clsx } from "clsx";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx(
        "animate-pulse rounded-lg bg-stone-200",
        className
      )}
    />
  );
}

export function BingoCardSkeleton() {
  return (
    <div className="w-full max-w-md mx-auto">
      <Skeleton className="h-8 w-3/4 mx-auto mb-4" />
      <div className="grid grid-cols-5 gap-1">
        {Array.from({ length: 25 }).map((_, i) => (
          <Skeleton key={i} className="aspect-square rounded-md" />
        ))}
      </div>
    </div>
  );
}

export function WordSearchSkeleton() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <Skeleton className="h-8 w-3/4 mx-auto mb-4" />
      <div className="grid gap-0.5" style={{ gridTemplateColumns: "repeat(15, 1fr)" }}>
        {Array.from({ length: 225 }).map((_, i) => (
          <Skeleton key={i} className="aspect-square rounded-sm" />
        ))}
      </div>
    </div>
  );
}

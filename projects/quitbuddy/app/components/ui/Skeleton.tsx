import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-lg bg-[#E8E4DE]',
        className
      )}
      aria-hidden="true"
    />
  );
}

export function HabitCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-[#E8E4DE] shadow-sm p-5 space-y-3">
      <Skeleton className="h-5 w-2/5" />
      <Skeleton className="h-20 w-28 rounded-xl" />
      <Skeleton className="h-4 w-3/5" />
      <Skeleton className="h-10 w-full rounded-xl" />
    </div>
  );
}

export function CheckInPostSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-[#E8E4DE] shadow-sm p-4 space-y-3">
      <div className="flex gap-3">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
      <Skeleton className="h-12 w-full" />
      <div className="flex gap-2">
        <Skeleton className="h-8 w-20 rounded-lg" />
        <Skeleton className="h-8 w-20 rounded-lg" />
        <Skeleton className="h-8 w-20 rounded-lg" />
      </div>
    </div>
  );
}

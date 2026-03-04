import clsx from "clsx";

interface SkeletonProps {
  className?: string;
  lines?: number;
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={clsx("animate-pulse bg-slate-200 rounded-lg", className)}
      aria-hidden="true"
    />
  );
}

export function SkeletonText({ lines = 3, className }: SkeletonProps) {
  return (
    <div className={clsx("flex flex-col gap-2", className)} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={clsx("animate-pulse bg-slate-200 rounded h-4", {
            "w-full": i < lines - 1,
            "w-3/4": i === lines - 1,
          })}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        "bg-white border border-slate-200 rounded-2xl p-6",
        className
      )}
      aria-hidden="true"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="animate-pulse bg-slate-200 rounded-full w-10 h-10" />
        <div className="flex-1">
          <div className="animate-pulse bg-slate-200 rounded h-4 w-32 mb-1" />
          <div className="animate-pulse bg-slate-200 rounded h-3 w-20" />
        </div>
      </div>
      <SkeletonText lines={3} />
    </div>
  );
}

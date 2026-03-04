import clsx from "clsx";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx("skeleton-shimmer rounded-lg", className)}
      aria-hidden="true"
    />
  );
}

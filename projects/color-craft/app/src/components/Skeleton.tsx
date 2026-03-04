import clsx from "clsx";

interface SkeletonProps {
  className?: string;
}

function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={clsx("skeleton-shimmer rounded", className)} />
  );
}

export default Skeleton;

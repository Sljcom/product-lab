import clsx from "clsx";

interface SkeletonProps {
  className?: string;
}

function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx("animate-shimmer rounded-button", className)}
      aria-hidden="true"
    />
  );
}

export default Skeleton;

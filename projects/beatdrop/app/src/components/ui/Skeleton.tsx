import clsx from "clsx";

interface SkeletonProps {
  className?: string;
}

function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx(
        "rounded-[var(--radius-md)] animate-shimmer",
        className,
      )}
    />
  );
}

export default Skeleton;

import clsx from "clsx";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string;
  height?: string;
}

function Skeleton({ className, variant = "text", width, height }: SkeletonProps) {
  return (
    <div
      className={clsx(
        "animate-shimmer",
        {
          "h-4 rounded": variant === "text",
          "rounded-full": variant === "circular",
          "rounded-lg": variant === "rectangular",
        },
        className
      )}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

export default Skeleton;

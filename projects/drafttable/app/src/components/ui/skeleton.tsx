import clsx from "clsx";

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  variant?: "text" | "circle" | "rect";
}

export function Skeleton({
  width,
  height,
  className,
  variant = "text",
}: SkeletonProps) {
  return (
    <div
      className={clsx(
        "animate-pulse bg-surface-200",
        {
          "h-4 w-full rounded": variant === "text",
          "rounded-full": variant === "circle",
          "rounded-lg": variant === "rect",
        },
        className
      )}
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
        ...(variant === "circle" && !width && !height
          ? { width: 40, height: 40 }
          : {}),
      }}
    />
  );
}

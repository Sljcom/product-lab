import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface SkeletonLineProps extends HTMLAttributes<HTMLDivElement> {
  h?: string;
  w?: string;
}

function SkeletonLine({ h = "h-4", w = "w-full", className, ...props }: SkeletonLineProps) {
  return (
    <div
      className={cn("animate-pulse rounded bg-gray-200", h, w, className)}
      {...props}
    />
  );
}

interface SkeletonRectProps extends HTMLAttributes<HTMLDivElement> {
  width: string;
  height: string;
}

function SkeletonRect({ width, height, className, ...props }: SkeletonRectProps) {
  return (
    <div
      className={cn("animate-pulse rounded-lg bg-gray-200", width, height, className)}
      {...props}
    />
  );
}

interface SkeletonCircleProps extends HTMLAttributes<HTMLDivElement> {
  size: string;
}

function SkeletonCircle({ size, className, ...props }: SkeletonCircleProps) {
  return (
    <div
      className={cn("animate-pulse rounded-full bg-gray-200", size, className)}
      {...props}
    />
  );
}

export { SkeletonLine, SkeletonRect, SkeletonCircle };

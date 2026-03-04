import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  rounded?: "sm" | "md" | "lg" | "full";
  /** Shorthand for height, applied as inline style */
  height?: string;
  /** Shorthand for width, applied as inline style */
  width?: string;
}

export function Skeleton({ className, rounded = "md", height, width }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-slate",
        { sm: "rounded", md: "rounded-lg", lg: "rounded-xl", full: "rounded-full" }[rounded],
        className
      )}
      style={{ height, width }}
      aria-hidden="true"
    />
  );
}

/** Convenience text skeleton line */
export function SkeletonText({ className }: { className?: string }) {
  return <Skeleton className={cn("h-4", className)} />;
}

export function SkeletonCard() {
  return (
    <div className="p-4 rounded-xl bg-charcoal border border-dim space-y-3">
      <Skeleton className="h-32 w-full" rounded="lg" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  );
}

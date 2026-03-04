import { Skeleton } from "@/components/ui/Skeleton";

export function DesignStudioSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Left: Canvas placeholder */}
      <Skeleton className="aspect-square w-full rounded-xl" />

      {/* Right: Tools + Config */}
      <div className="flex flex-col gap-6">
        {/* Title + price */}
        <div>
          <Skeleton className="h-7 w-2/3" />
          <Skeleton className="mt-2 h-5 w-20" />
        </div>

        {/* Toolbar tabs */}
        <div className="flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-24 rounded-lg" />
          ))}
        </div>

        {/* Tool area */}
        <Skeleton className="h-48 w-full rounded-xl" />

        {/* Variant selector */}
        <div className="border-t border-gray-200 pt-6">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-3 h-10 w-full rounded-lg" />
          <div className="mt-4">
            <Skeleton className="h-4 w-16" />
            <div className="mt-2 flex items-center gap-3">
              <Skeleton className="h-9 w-9 rounded-lg" />
              <Skeleton className="h-5 w-8" />
              <Skeleton className="h-9 w-9 rounded-lg" />
            </div>
          </div>
        </div>

        {/* Add to cart button */}
        <Skeleton className="h-12 w-full rounded-xl" />
      </div>
    </div>
  );
}

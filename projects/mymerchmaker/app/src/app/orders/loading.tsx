import { Skeleton } from "@/components/ui/Skeleton";

export default function OrdersLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Skeleton className="h-6 w-6 rounded" />
        <Skeleton className="h-8 w-32" />
      </div>
      <Skeleton className="mt-2 h-4 w-56" />

      {/* Stats bar */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
          >
            <Skeleton className="h-10 w-10 rounded-lg" />
            <div>
              <Skeleton className="h-5 w-8" />
              <Skeleton className="mt-1 h-3 w-16" />
            </div>
          </div>
        ))}
      </div>

      {/* Order cards */}
      <div className="mt-8 flex flex-col gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border-l-4 border-gray-200 bg-white p-4 shadow-sm dark:border-gray-600 dark:bg-gray-800"
          >
            <div className="flex items-start gap-4">
              {/* Thumbnails */}
              <div className="flex -space-x-2">
                <Skeleton className="h-14 w-14 rounded-lg" />
                <Skeleton className="h-14 w-14 rounded-lg" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="mt-1.5 h-3 w-24" />
                  </div>
                  <Skeleton className="h-5 w-20 rounded-full" />
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-3 w-14" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

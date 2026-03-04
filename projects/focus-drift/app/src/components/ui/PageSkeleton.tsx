/**
 * Loading skeleton shown while lazy-loaded pages are being fetched.
 * Replaces the previous spinner with a shimmer-based skeleton that
 * matches the visual structure of the mixer page layout.
 */
function SkeletonBlock({ className }: { className: string }) {
  return <div className={`animate-shimmer rounded-lg ${className}`} />;
}

function PageSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8" aria-busy="true" aria-label="Loading page">
      {/* Page title skeleton */}
      <SkeletonBlock className="mb-8 h-8 w-48" />

      {/* Top bar / filter tabs skeleton */}
      <div className="mb-6 flex gap-2">
        <SkeletonBlock className="h-9 w-16 rounded-lg" />
        <SkeletonBlock className="h-9 w-20 rounded-lg" />
        <SkeletonBlock className="h-9 w-20 rounded-lg" />
        <SkeletonBlock className="h-9 w-24 rounded-lg" />
        <SkeletonBlock className="hidden h-9 w-20 rounded-lg sm:block" />
      </div>

      {/* Content grid — mimics sound tile grid or stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="rounded-xl border border-border p-4 dark:border-[#2E2E36]"
          >
            <SkeletonBlock className="mb-3 size-8 rounded-full" />
            <SkeletonBlock className="mb-2 h-4 w-3/4" />
            <SkeletonBlock className="h-3 w-1/2" />
          </div>
        ))}
      </div>

      {/* Sidebar-like skeleton for wider screens */}
      <div className="mt-6 hidden gap-4 lg:flex">
        <div className="flex-1">
          <SkeletonBlock className="h-32 w-full rounded-xl" />
        </div>
        <div className="w-72 shrink-0">
          <SkeletonBlock className="mb-3 h-40 w-full rounded-xl" />
          <SkeletonBlock className="h-28 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default PageSkeleton;

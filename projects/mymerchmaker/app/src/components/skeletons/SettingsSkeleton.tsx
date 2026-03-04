import { Skeleton } from "@/components/ui/Skeleton";

export function SettingsSkeleton() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div>
          <Skeleton className="h-7 w-32" />
          <Skeleton className="mt-1.5 h-4 w-56" />
        </div>
      </div>

      {/* Profile card */}
      <div className="space-y-6">
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-700">
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-5 w-16" />
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-40" />
            </div>
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>
          <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-700">
            <Skeleton className="h-9 w-24 rounded-lg" />
          </div>
        </div>

        {/* Export data card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-700">
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-5 w-32" />
          </div>
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-1.5 h-4 w-3/4" />
          <Skeleton className="mt-4 h-9 w-40 rounded-lg" />
        </div>

        {/* Cookie prefs card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-700">
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-5 w-36" />
          </div>
          <div className="mt-4 space-y-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg px-3 py-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            ))}
          </div>
          <Skeleton className="mt-4 h-9 w-48 rounded-lg" />
        </div>

        {/* Privacy links card */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-700">
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-5 w-28" />
          </div>
          <div className="mt-4 space-y-1">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
        </div>

        {/* Danger zone card */}
        <div className="rounded-xl border border-red-200 bg-white p-6 dark:border-red-900 dark:bg-gray-800">
          <div className="flex items-center gap-3 border-b border-red-100 pb-4 dark:border-red-900">
            <Skeleton className="h-5 w-5 rounded" />
            <Skeleton className="h-5 w-24" />
          </div>
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-1.5 h-4 w-5/6" />
          <Skeleton className="mt-4 h-9 w-36 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

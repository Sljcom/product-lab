import { Skeleton } from "@/components/ui/Skeleton";

export default function PrivacyLoading() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 via-white to-accent-50/30 dark:from-brand-950/40 dark:via-gray-950 dark:to-gray-950">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="mt-6 flex flex-col items-center text-center">
            <Skeleton className="h-6 w-32 rounded-full" />
            <Skeleton className="mt-4 h-9 w-64" />
            <Skeleton className="mt-3 h-5 w-80" />
          </div>
        </div>
      </section>

      {/* Short version box */}
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
          <Skeleton className="h-5 w-36" />
          <div className="mt-4 space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-start gap-3">
                <Skeleton className="h-6 w-6 shrink-0 rounded-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Accordion sections */}
        <div className="mt-8 space-y-3 pb-16">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="flex items-center gap-3">
                <Skeleton className="h-5 w-5 rounded" />
                <Skeleton className="h-5 w-48" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

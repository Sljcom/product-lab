import { Skeleton } from "@/components/ui/Skeleton";

export default function AuthLoading() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Left: Brand panel (desktop only) */}
      <div className="hidden w-1/2 flex-col items-center justify-center bg-gradient-to-br from-brand-50 via-white to-accent-50 px-12 lg:flex dark:from-brand-950/40 dark:via-gray-950 dark:to-accent-950/40">
        <Skeleton className="h-64 w-64 rounded-2xl" />
        <div className="mt-8 flex flex-col items-center">
          <div className="flex items-center gap-2">
            <Skeleton className="h-7 w-7 rounded" />
            <Skeleton className="h-6 w-32" />
          </div>
          <Skeleton className="mt-3 h-4 w-64" />
          <Skeleton className="mt-1 h-4 w-48" />
          <div className="mt-6 flex gap-6">
            <Skeleton className="h-10 w-16" />
            <Skeleton className="h-10 w-16" />
            <Skeleton className="h-10 w-16" />
          </div>
        </div>
      </div>

      {/* Right: Auth form */}
      <div className="flex w-full items-center justify-center px-4 py-16 lg:w-1/2">
        <div className="w-full max-w-sm space-y-6">
          <div className="text-center">
            <Skeleton className="mx-auto h-8 w-40" />
            <Skeleton className="mx-auto mt-2 h-4 w-56" />
          </div>
          <div className="space-y-4">
            <div>
              <Skeleton className="h-3.5 w-12" />
              <Skeleton className="mt-1.5 h-10 w-full rounded-lg" />
            </div>
            <div>
              <Skeleton className="h-3.5 w-16" />
              <Skeleton className="mt-1.5 h-10 w-full rounded-lg" />
            </div>
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="h-px flex-1" />
            <Skeleton className="h-3 w-8" />
            <Skeleton className="h-px flex-1" />
          </div>
          <Skeleton className="h-11 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

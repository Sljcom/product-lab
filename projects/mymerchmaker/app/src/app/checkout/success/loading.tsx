import { Skeleton } from "@/components/ui/Skeleton";

export default function CheckoutSuccessLoading() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      {/* Illustration */}
      <Skeleton className="mx-auto h-44 w-52 rounded-2xl" />

      {/* Title */}
      <Skeleton className="mx-auto mt-4 h-8 w-56" />

      {/* Description */}
      <Skeleton className="mx-auto mt-3 h-5 w-80" />
      <Skeleton className="mx-auto mt-2 h-4 w-72" />

      {/* Order reference */}
      <Skeleton className="mx-auto mt-4 h-8 w-64 rounded-lg" />

      {/* Buttons */}
      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Skeleton className="h-11 w-40 rounded-lg" />
        <Skeleton className="h-11 w-40 rounded-lg" />
      </div>

      {/* Share section */}
      <div className="mt-10 border-t border-gray-100 pt-8 dark:border-gray-800">
        <Skeleton className="mx-auto h-4 w-40" />
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-32 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}

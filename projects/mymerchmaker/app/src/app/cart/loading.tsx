import { Skeleton } from "@/components/ui/Skeleton";

function CartItemSkeleton() {
  return (
    <div className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <Skeleton className="h-24 w-24 shrink-0 rounded-lg" />
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="mt-1.5 h-3.5 w-1/2" />
        </div>
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
}

export default function CartLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-20" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart items */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          <CartItemSkeleton />
          <CartItemSkeleton />
          <CartItemSkeleton />
        </div>

        {/* Order summary sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
            <Skeleton className="h-5 w-32" />

            {/* Shipping progress bar */}
            <div className="mt-4">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="mt-2 h-2 w-full rounded-full" />
            </div>

            {/* Design thumbnails */}
            <div className="mt-4 flex gap-2">
              <Skeleton className="h-12 w-12 rounded-lg" />
              <Skeleton className="h-12 w-12 rounded-lg" />
            </div>

            {/* Promo code */}
            <Skeleton className="mt-4 h-4 w-36" />

            {/* Summary rows */}
            <div className="mt-6 space-y-3">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-14" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-14" />
              </div>
              <div className="border-t border-gray-200 pt-3 dark:border-gray-700">
                <div className="flex justify-between">
                  <Skeleton className="h-5 w-12" />
                  <Skeleton className="h-5 w-16" />
                </div>
              </div>
            </div>

            {/* Checkout button */}
            <Skeleton className="mt-6 h-12 w-full rounded-lg" />

            {/* Trust signals */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-10 rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SkeletonProps {
  className?: string
  height?: string | number
  width?: string | number
  rounded?: boolean
}

export function Skeleton({ className = '', height, width, rounded = false }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-haze ${rounded ? 'rounded-full' : 'rounded-lg'} ${className}`}
      style={{ height, width }}
      aria-hidden="true"
    />
  )
}

export function EntryCardSkeleton() {
  return (
    <div className="bg-twilight border border-mist rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <Skeleton width={120} height={14} />
        <Skeleton width={40} height={20} rounded />
      </div>
      <Skeleton height={14} />
      <Skeleton height={14} width="75%" />
    </div>
  )
}

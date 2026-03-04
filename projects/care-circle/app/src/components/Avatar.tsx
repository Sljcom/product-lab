import { clsx } from 'clsx'
import { getInitials } from '@/lib/format'

interface AvatarProps {
  name: string
  imageUrl?: string | null
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Avatar({ name, imageUrl, size = 'md', className }: AvatarProps) {
  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-lg',
  }[size]

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className={clsx('rounded-full object-cover', sizeClasses, className)}
      />
    )
  }

  return (
    <div
      className={clsx(
        'flex items-center justify-center rounded-full bg-teal-100 font-semibold text-teal-700',
        sizeClasses,
        className,
      )}
      aria-label={name}
    >
      {getInitials(name)}
    </div>
  )
}

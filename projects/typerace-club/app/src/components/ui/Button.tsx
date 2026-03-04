import clsx from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  isLoading?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  isLoading = false,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-lg font-heading font-medium transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-race-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-ink)]',
        'disabled:pointer-events-none disabled:opacity-50',
        {
          'px-3 py-1.5 text-sm': size === 'sm',
          'px-5 py-2.5 text-[15px]': size === 'md',
          'px-7 py-3.5 text-base': size === 'lg',
        },
        {
          'bg-[var(--color-race-gold)] text-[var(--color-ink)] hover:bg-[var(--color-race-gold-bright)] active:scale-[0.98]': variant === 'primary',
          'bg-[var(--color-slate)] text-[var(--color-cloud)] border border-[var(--color-mist)] hover:border-[var(--color-fog)] hover:bg-[var(--color-slate-deep)]': variant === 'secondary',
          'bg-transparent text-[var(--color-fog)] hover:bg-[var(--color-slate)] hover:text-[var(--color-cloud)]': variant === 'ghost',
          'bg-red-500 text-white hover:bg-red-600': variant === 'danger',
          'border border-[var(--color-mist)] bg-transparent text-[var(--color-cloud)] hover:border-[var(--color-fog)] hover:bg-[var(--color-slate)]': variant === 'outline',
        },
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  )
}

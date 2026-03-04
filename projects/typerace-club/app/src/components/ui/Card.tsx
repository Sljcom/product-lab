import clsx from 'clsx'
import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hover?: boolean
}

export function Card({ children, hover = false, className, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-[var(--radius-card)] border border-[var(--color-mist)] bg-[var(--color-slate-deep)] p-6',
        hover && 'cursor-pointer transition-all duration-200 hover:border-[var(--color-fog)] hover:shadow-[var(--shadow-card)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

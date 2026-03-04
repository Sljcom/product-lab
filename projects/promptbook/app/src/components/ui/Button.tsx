import { cn } from '@/lib/utils';
import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pb-violet disabled:pointer-events-none disabled:opacity-50',
        {
          'bg-pb-violet text-white hover:bg-pb-violet-dark': variant === 'primary',
          'bg-pb-surface text-pb-body border border-pb-border hover:bg-pb-border/50': variant === 'secondary',
          'text-pb-body hover:bg-pb-border/40 hover:text-pb-heading': variant === 'ghost',
          'bg-pb-error/10 text-pb-error hover:bg-pb-error/20 border border-pb-error/30': variant === 'danger',
          'border border-pb-border text-pb-body hover:bg-pb-border/40': variant === 'outline',
        },
        {
          'h-7 px-3 text-xs': size === 'sm',
          'h-9 px-4 text-sm': size === 'md',
          'h-11 px-6 text-base': size === 'lg',
        },
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

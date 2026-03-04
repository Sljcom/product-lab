import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'tag' | 'model' | 'pro';
  color?: string;
}

export function Badge({ variant = 'tag', color, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium',
        variant === 'tag' && 'bg-pb-border/60 text-pb-body',
        variant === 'model' && 'bg-pb-violet/10 text-pb-violet-light',
        variant === 'pro' && 'bg-pb-violet text-white',
        className,
      )}
      style={color ? { backgroundColor: `${color}20`, color } : undefined}
      {...props}
    >
      {children}
    </span>
  );
}

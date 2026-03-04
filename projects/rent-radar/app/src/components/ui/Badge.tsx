import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'muted' | 'blue';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
  const variants = {
    default: 'bg-sky-wash text-radar-blue',
    success: 'bg-mint-wash text-verified-green',
    warning: 'bg-amber-50 text-amber-alert',
    danger: 'bg-rose-wash text-eviction-red',
    muted: 'bg-pearl text-storm',
    blue: 'bg-radar-blue text-white',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-badge font-heading font-semibold uppercase tracking-wide',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}

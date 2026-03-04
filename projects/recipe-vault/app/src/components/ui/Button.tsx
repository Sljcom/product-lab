import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center font-sans font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent cursor-pointer',
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        size === 'sm' && 'px-3 py-1.5 text-sm gap-1.5',
        size === 'md' && 'px-4 py-2 text-sm gap-2',
        size === 'lg' && 'px-6 py-3 text-base gap-2.5',
        variant === 'primary' &&
          'bg-brand-accent text-white hover:bg-brand-accent-hover active:bg-orange-800 shadow-sm hover:shadow-md',
        variant === 'secondary' &&
          'bg-brand-surface text-brand-text border border-brand-border hover:bg-brand-elevated active:bg-brand-border',
        variant === 'ghost' &&
          'bg-transparent text-brand-text-secondary hover:bg-brand-elevated hover:text-brand-text active:bg-brand-border',
        variant === 'danger' &&
          'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm hover:shadow-md',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

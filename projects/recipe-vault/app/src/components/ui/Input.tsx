import clsx from 'clsx';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium font-sans text-brand-text mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={clsx(
          'w-full px-3 py-2 bg-brand-surface border rounded-lg font-sans text-brand-text text-sm',
          'placeholder:text-brand-text-muted',
          'focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent',
          'transition-all duration-200',
          error
            ? 'border-red-400 focus:ring-red-500'
            : 'border-brand-border hover:border-brand-text-muted',
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-xs font-sans text-red-600">{error}</p>
      )}
    </div>
  );
}

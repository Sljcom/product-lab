import { clsx } from 'clsx'
import { forwardRef, type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, error, className, id, ...props }, ref) {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-')
    return (
      <div className="space-y-1">
        <label htmlFor={inputId} className="block text-sm font-medium text-stone-700">
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full rounded-lg border px-3 py-2 text-sm transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500',
            'placeholder:text-stone-400',
            error ? 'border-red-300 bg-red-50' : 'border-stone-200 bg-white',
            className,
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
    )
  },
)

import { type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-cream"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={[
            'w-full px-4 py-3 rounded-lg bg-haze border text-cream placeholder:text-pewter text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-violet focus:ring-offset-0',
            error
              ? 'border-coral focus:ring-coral'
              : 'border-mist hover:border-violet',
            className,
          ].join(' ')}
          {...props}
        />
        {error && (
          <span className="text-xs text-coral">{error}</span>
        )}
        {helperText && !error && (
          <span className="text-xs text-pewter">{helperText}</span>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

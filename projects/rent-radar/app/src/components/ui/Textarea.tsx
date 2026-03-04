'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  characterCount?: number;
  maxCharacters?: number;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, characterCount, maxCharacters, className, id, ...props }, ref) => {
    const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    const isNearLimit = maxCharacters && characterCount !== undefined && characterCount > maxCharacters * 0.9;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={textareaId} className="text-sm font-heading font-semibold text-slate-dark">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            'w-full rounded-input border bg-pearl text-slate-dark placeholder:text-haze',
            'text-body px-4 py-3',
            'transition-all duration-150 resize-none',
            'focus:outline-none focus:bg-white focus:border-radar-blue focus:ring-2 focus:ring-radar-blue/20',
            error ? 'border-eviction-red' : 'border-mist',
            className
          )}
          {...props}
        />
        <div className="flex items-center justify-between">
          <div>
            {error && <p className="text-sm text-eviction-red">{error}</p>}
            {hint && !error && <p className="text-sm text-haze">{hint}</p>}
          </div>
          {maxCharacters !== undefined && characterCount !== undefined && (
            <span className={cn('text-xs', isNearLimit ? 'text-amber-alert' : 'text-haze')}>
              {characterCount}/{maxCharacters}
            </span>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
export default Textarea;

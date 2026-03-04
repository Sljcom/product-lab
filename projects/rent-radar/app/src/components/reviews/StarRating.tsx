'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getRatingColor } from '@/lib/utils';

interface StarRatingDisplayProps {
  rating: number;
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
  className?: string;
}

export function StarRatingDisplay({ rating, maxStars = 5, size = 'md', showNumber = false, className }: StarRatingDisplayProps) {
  const color = getRatingColor(rating);
  const sizeClasses = { sm: 'size-3.5', md: 'size-4', lg: 'size-5' };

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {Array.from({ length: maxStars }).map((_, i) => {
        const filled = i < Math.floor(rating);
        const partial = !filled && i < rating;
        return (
          <Star
            key={i}
            className={cn(
              sizeClasses[size],
              filled || partial ? 'fill-current' : 'fill-none'
            )}
            style={{ color: filled || partial ? color : '#E2E6EC' }}
          />
        );
      })}
      {showNumber && (
        <span className="ml-1 font-heading font-bold text-sm" style={{ color }}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}

interface StarRatingInputProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  error?: string;
}

export function StarRatingInput({ value, onChange, label, error }: StarRatingInputProps) {
  const [hovered, setHovered] = useState(0);
  const displayValue = hovered || value;
  const color = displayValue > 0 ? getRatingColor(displayValue) : '#E2E6EC';

  const labels = ['Terrible', 'Poor', 'Average', 'Good', 'Excellent'];

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-heading font-semibold text-slate-dark">{label}</label>
      )}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onChange(i + 1)}
              onMouseEnter={() => setHovered(i + 1)}
              onMouseLeave={() => setHovered(0)}
              className="p-1 rounded-btn transition-transform hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-blue"
              aria-label={`${i + 1} star${i > 0 ? 's' : ''}`}
            >
              <Star
                className="size-8"
                style={{
                  color: i < displayValue ? color : '#E2E6EC',
                  fill: i < displayValue ? color : 'none',
                  transition: 'color 0.1s, fill 0.1s',
                }}
              />
            </button>
          ))}
        </div>
        {displayValue > 0 && (
          <span className="text-sm font-heading font-semibold" style={{ color }}>
            {labels[displayValue - 1]}
          </span>
        )}
      </div>
      {error && <p className="text-sm text-eviction-red">{error}</p>}
    </div>
  );
}

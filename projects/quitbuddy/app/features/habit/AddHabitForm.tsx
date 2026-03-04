'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { habitSchema } from '@/lib/validations';
import type { HabitFormData } from '@/lib/validations';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { CATEGORY_LABELS } from '@/types/habit.types';
import type { HabitCategory } from '@/types/habit.types';
import { cn } from '@/lib/utils';

interface AddHabitFormProps {
  onSubmit: (data: HabitFormData) => Promise<void>;
  loading?: boolean;
}

const categories = Object.entries(CATEGORY_LABELS) as [
  HabitCategory,
  string,
][];

export function AddHabitForm({ onSubmit, loading = false }: AddHabitFormProps) {
  const today = new Date().toISOString().split('T')[0] ?? '';

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<HabitFormData>({
    resolver: zodResolver(habitSchema),
    defaultValues: {
      category: 'other',
      quit_date: today,
      daily_cost_usd: null,
    },
  });

  const selectedCategory = watch('category');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input
        label="What are you quitting?"
        placeholder="e.g. vaping, social media, sugar..."
        error={errors.name?.message}
        {...register('name')}
      />

      <div className="space-y-1.5">
        <label className="text-sm font-semibold text-[#2D3142] tracking-wide">
          Category
        </label>
        <div className="grid grid-cols-2 gap-2">
          {categories.map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setValue('category', value)}
              className={cn(
                'px-3 py-2 rounded-xl text-sm font-medium border transition-all duration-150 text-left',
                selectedCategory === value
                  ? 'border-[#4A7C59] bg-[#4A7C59]/10 text-[#4A7C59]'
                  : 'border-[#E8E4DE] bg-white text-[#7A7F88] hover:border-[#C8C4BE] hover:text-[#2D3142]'
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {errors.category && (
          <p className="text-xs text-[#E8766A]">{errors.category.message}</p>
        )}
      </div>

      <Input
        label="When did you quit?"
        type="date"
        max={today}
        error={errors.quit_date?.message}
        {...register('quit_date')}
      />

      <Input
        label="Daily cost (optional)"
        type="number"
        step="0.01"
        min="0"
        placeholder="e.g. 12.00"
        hint="We'll calculate how much you've saved"
        error={errors.daily_cost_usd?.message}
        {...register('daily_cost_usd', {
          setValueAs: (v: string) => (v === '' || v === undefined ? null : parseFloat(v)),
        })}
      />

      <Button type="submit" fullWidth size="lg" loading={loading}>
        Start tracking
      </Button>
    </form>
  );
}

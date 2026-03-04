'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkInSchema, type CheckInFormData } from '@/lib/validations';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { MoodType } from '@/types/group.types';

interface CheckInFormProps {
  groupId: string;
  onSubmit: (data: CheckInFormData) => Promise<void>;
  loading?: boolean;
}

const MOODS: { value: MoodType; label: string }[] = [
  { value: 'great', label: 'Doing great' },
  { value: 'neutral', label: 'Hanging in' },
  { value: 'struggling', label: 'Struggling' },
];

const MOOD_COLORS: Record<MoodType, string> = {
  great: 'border-[#4A7C59] bg-[#4A7C59]/10 text-[#4A7C59]',
  neutral: 'border-[#7A7F88] bg-[#7A7F88]/10 text-[#7A7F88]',
  struggling: 'border-[#E8766A] bg-[#E8766A]/10 text-[#E8766A]',
};

export function CheckInForm({
  groupId,
  onSubmit,
  loading = false,
}: CheckInFormProps) {
  const [charCount, setCharCount] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CheckInFormData>({
    resolver: zodResolver(checkInSchema),
    defaultValues: {
      group_id: groupId,
      mood: 'neutral',
      content: '',
    },
  });

  const selectedMood = watch('mood');

  async function onFormSubmit(data: CheckInFormData) {
    await onSubmit(data);
    reset({ group_id: groupId, mood: 'neutral', content: '' });
    setCharCount(0);
  }

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className="bg-white rounded-2xl border border-[#E8E4DE] p-4 space-y-3 shadow-sm"
    >
      {/* Hidden group_id */}
      <input type="hidden" {...register('group_id')} />

      {/* Mood selector */}
      <div className="flex gap-2">
        {MOODS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setValue('mood', value)}
            className={cn(
              'flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all duration-150',
              selectedMood === value
                ? MOOD_COLORS[value]
                : 'border-[#E8E4DE] text-[#7A7F88] hover:border-[#C8C4BE]'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Text area */}
      <div>
        <textarea
          {...register('content', {
            onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setCharCount(e.target.value.length),
          })}
          placeholder="How's today going? Share with your group..."
          rows={3}
          maxLength={280}
          className={cn(
            'w-full resize-none rounded-xl border border-[#E8E4DE] bg-[#FAF7F2] px-4 py-3',
            'text-sm text-[#2D3142] placeholder:text-[#7A7F88]',
            'focus:outline-none focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent',
            'transition-all duration-150',
            errors.content && 'border-[#E8766A]'
          )}
          aria-label="Check-in message"
        />
        <div className="flex justify-between mt-1">
          {errors.content ? (
            <p className="text-xs text-[#E8766A]">{errors.content.message}</p>
          ) : (
            <span />
          )}
          <span
            className={cn(
              'text-xs',
              charCount > 250 ? 'text-[#E8766A]' : 'text-[#7A7F88]'
            )}
          >
            {charCount}/280
          </span>
        </div>
      </div>

      <Button type="submit" fullWidth loading={loading} size="md">
        Post check-in
      </Button>
    </form>
  );
}

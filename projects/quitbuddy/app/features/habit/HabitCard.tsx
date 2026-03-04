'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StreakCounter } from './StreakCounter';
import { SlipModal } from './SlipModal';
import { cn, formatMoneySaved, getDaysSince } from '@/lib/utils';
import type { HabitWithStreak } from '@/types/habit.types';
import { getNextMilestone } from '@/lib/milestones';
import { CheckSquare, TrendingUp, DollarSign } from 'lucide-react';

interface HabitCardProps {
  habit: HabitWithStreak;
  onCheckIn: () => void;
  onSlip: () => void;
  hasCheckedInToday: boolean;
}

export function HabitCard({
  habit,
  onCheckIn,
  onSlip,
  hasCheckedInToday,
}: HabitCardProps) {
  const [showSlipModal, setShowSlipModal] = useState(false);
  const streak = habit.streak?.current_streak_days ?? getDaysSince(habit.quit_date);
  const nextMilestone = getNextMilestone(streak);
  const moneySaved =
    habit.daily_cost_usd != null
      ? formatMoneySaved(habit.daily_cost_usd, streak)
      : null;

  return (
    <>
      <Card className="overflow-hidden" elevated>
        <StreakCounter days={streak} habitName={habit.name} />

        {/* Next milestone progress */}
        {nextMilestone && (
          <div className="px-5 pb-4">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs text-[#7A7F88]">
                Next: {nextMilestone.name}
              </span>
              <span className="text-xs font-semibold text-[#4A7C59]">
                {nextMilestone.days - streak}d away
              </span>
            </div>
            <div className="h-2 bg-[#E8E4DE] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#4A7C59] rounded-full transition-all duration-700"
                style={{ width: `${nextMilestone.progress}%` }}
                role="progressbar"
                aria-valuenow={nextMilestone.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${Math.round(nextMilestone.progress)}% to ${nextMilestone.name} milestone`}
              />
            </div>
          </div>
        )}

        {/* Stats row */}
        {(moneySaved ?? habit.streak?.longest_streak_days) && (
          <div className="flex gap-3 px-5 pb-4">
            {moneySaved && (
              <div className="flex items-center gap-1.5 text-sm text-[#7A7F88]">
                <DollarSign size={14} className="text-[#4A7C59]" />
                <span className="font-semibold text-[#2D3142]">{moneySaved}</span>
                <span>saved</span>
              </div>
            )}
            {habit.streak?.longest_streak_days != null &&
              habit.streak.longest_streak_days > streak && (
                <div className="flex items-center gap-1.5 text-sm text-[#7A7F88]">
                  <TrendingUp size={14} className="text-[#6B9FCC]" />
                  <span>Best: {habit.streak.longest_streak_days}d</span>
                </div>
              )}
          </div>
        )}

        {/* Actions */}
        <div className="px-5 pb-5 flex gap-3">
          {hasCheckedInToday ? (
            <div
              className={cn(
                'flex-1 flex items-center justify-center gap-2 h-11 rounded-xl',
                'bg-[#4A7C59]/10 text-[#4A7C59] font-medium text-sm'
              )}
            >
              <CheckSquare size={18} />
              Checked in today
            </div>
          ) : (
            <Button variant="primary" fullWidth size="lg" onClick={onCheckIn}>
              <CheckSquare size={18} />
              Check in
            </Button>
          )}

          <Button
            variant="ghost"
            size="lg"
            onClick={() => setShowSlipModal(true)}
            className="text-[#7A7F88] hover:text-[#E8766A]"
            aria-label="Log a slip"
          >
            Slipped
          </Button>
        </div>
      </Card>

      <SlipModal
        open={showSlipModal}
        habitName={habit.name}
        onClose={() => setShowSlipModal(false)}
        onConfirm={() => {
          setShowSlipModal(false);
          onSlip();
        }}
      />
    </>
  );
}

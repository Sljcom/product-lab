'use client';

import { useState, useEffect } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { MilestoneBadge } from '@/features/milestones/MilestoneBadge';
import { HabitCardSkeleton } from '@/components/ui/Skeleton';
import { createClient } from '@/lib/supabase/client';
import type { Milestone } from '@/types/habit.types';
import type { HabitWithStreak } from '@/types/habit.types';
import { MILESTONE_THRESHOLDS } from '@/types/habit.types';

interface HabitMilestones {
  habit: HabitWithStreak;
  milestones: Milestone[];
  currentStreak: number;
}

export default function MilestonesPage() {
  const [habitData, setHabitData] = useState<HabitMilestones[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    loadData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadData() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setLoading(false); return; }

    const { data: habits } = await supabase
      .from('habits')
      .select('*, streak:streaks(*), milestones(*)')
      .eq('user_id', user.id)
      .eq('is_active', true);

    if (habits) {
      setHabitData(
        (habits as HabitWithStreak[]).map((h) => ({
          habit: h,
          milestones: h.milestones ?? [],
          currentStreak: h.streak?.current_streak_days ?? 0,
        }))
      );
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <PageContainer>
        <HabitCardSkeleton />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <h1
        className="text-2xl font-medium text-[#2D3142] mb-2"
        style={{ fontFamily: 'Fraunces, serif' }}
      >
        Your milestones
      </h1>
      <p className="text-sm text-[#7A7F88] mb-8">
        Every badge is earned. Every day counts.
      </p>

      {habitData.length === 0 ? (
        <p className="text-[#7A7F88] text-center py-12">
          Add a habit to start earning milestones.
        </p>
      ) : (
        <div className="space-y-8">
          {habitData.map(({ habit, milestones, currentStreak }) => {
            const awardedDays = new Set(milestones.map((m) => m.days_count));

            return (
              <div key={habit.id}>
                <h2
                  className="text-lg font-medium text-[#2D3142] mb-4 capitalize"
                  style={{ fontFamily: 'Fraunces, serif' }}
                >
                  {habit.name}
                  <span className="text-sm font-normal text-[#7A7F88] ml-2">
                    — {currentStreak} day streak
                  </span>
                </h2>

                <div className="grid grid-cols-4 gap-4">
                  {MILESTONE_THRESHOLDS.map(({ days, name }) => {
                    const awarded = awardedDays.has(days);
                    const reachable = currentStreak >= days;
                    return (
                      <div key={days} className="flex justify-center">
                        <MilestoneBadge
                          daysCount={days}
                          badgeName={name}
                          awarded={awarded || reachable}
                          size="sm"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </PageContainer>
  );
}

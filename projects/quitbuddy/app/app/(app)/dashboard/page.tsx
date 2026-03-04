'use client';

import { useState, useEffect } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { HabitCard } from '@/features/habit/HabitCard';
import { AddHabitForm } from '@/features/habit/AddHabitForm';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { HabitCardSkeleton } from '@/components/ui/Skeleton';
import { EmptyGroupIllustration } from '@/illustrations/EmptyGroup';
import { createClient } from '@/lib/supabase/client';
import { getDaysSince } from '@/lib/utils';
import type { HabitFormData } from '@/lib/validations';
import type { HabitWithStreak } from '@/types/habit.types';
import { Plus } from 'lucide-react';

export default function DashboardPage() {
  const [habits, setHabits] = useState<HabitWithStreak[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [addingHabit, setAddingHabit] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    loadHabits();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadHabits() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }

    const { data: habitsData } = await supabase
      .from('habits')
      .select('*, streak:streaks(*), milestones(*)')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .order('created_at', { ascending: true });

    setHabits((habitsData as HabitWithStreak[]) ?? []);
    setLoading(false);
  }

  async function handleAddHabit(data: HabitFormData) {
    setAddingHabit(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: newHabit } = await supabase
      .from('habits')
      .insert({
        user_id: user.id,
        name: data.name,
        category: data.category,
        quit_date: data.quit_date,
        daily_cost_usd: data.daily_cost_usd ?? null,
      })
      .select('*, streak:streaks(*), milestones(*)')
      .single();

    if (newHabit) {
      setHabits((prev) => [...prev, newHabit as HabitWithStreak]);
    }
    setAddingHabit(false);
    setShowAddHabit(false);
  }

  async function handleCheckIn(habitId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const today = new Date().toISOString().split('T')[0];
    await supabase.from('streaks').upsert({
      habit_id: habitId,
      last_checkin_date: today,
    }, { onConflict: 'habit_id' });

    await loadHabits();
  }

  async function handleSlip(habitId: string) {
    await supabase
      .from('streaks')
      .update({
        current_streak_days: 0,
        total_slip_count: supabase.rpc('increment_slip', { habit_id: habitId }),
      })
      .eq('habit_id', habitId);

    await loadHabits();
  }

  const today = new Date().toISOString().split('T')[0] ?? '';

  return (
    <PageContainer>
      <div className="flex items-center justify-between mb-6">
        <h1
          className="text-2xl font-medium text-[#2D3142]"
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          Your progress
        </h1>
        <Button
          size="sm"
          onClick={() => setShowAddHabit(true)}
          aria-label="Add a habit to quit"
        >
          <Plus size={16} />
          Add habit
        </Button>
      </div>

      {loading ? (
        <div className="space-y-4">
          <HabitCardSkeleton />
          <HabitCardSkeleton />
        </div>
      ) : habits.length === 0 ? (
        <div className="text-center py-16">
          <EmptyGroupIllustration className="w-40 h-32 mx-auto mb-6 opacity-80" />
          <h2
            className="text-xl font-medium text-[#2D3142] mb-2"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            Start your journey
          </h2>
          <p className="text-sm text-[#7A7F88] mb-6 max-w-xs mx-auto">
            Add the first habit you want to quit. No judgment here.
          </p>
          <Button onClick={() => setShowAddHabit(true)}>
            <Plus size={16} />
            Add your first habit
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {habits.map((habit) => {
            const lastCheckin = habit.streak?.last_checkin_date;
            const hasCheckedInToday = lastCheckin === today;
            const streak = habit.streak?.current_streak_days ?? getDaysSince(habit.quit_date);

            return (
              <HabitCard
                key={habit.id}
                habit={{ ...habit, streak: habit.streak ? { ...habit.streak, current_streak_days: streak } : null }}
                hasCheckedInToday={hasCheckedInToday}
                onCheckIn={() => handleCheckIn(habit.id)}
                onSlip={() => handleSlip(habit.id)}
              />
            );
          })}
        </div>
      )}

      <Modal
        open={showAddHabit}
        onClose={() => setShowAddHabit(false)}
        title="Add a habit to quit"
      >
        <AddHabitForm onSubmit={handleAddHabit} loading={addingHabit} />
      </Modal>
    </PageContainer>
  );
}

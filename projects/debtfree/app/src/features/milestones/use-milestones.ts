'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { BadgeId, UserBadge } from '@/types/badge';
import { useAppStore } from '@/stores/app-store';

export function useMilestones(userId: string | undefined) {
  const [earnedBadges, setEarnedBadges] = useState<UserBadge[]>([]);
  const [loading, setLoading] = useState(true);
  const triggerCelebration = useAppStore((s) => s.triggerCelebration);
  const supabase = createClient();

  const refresh = useCallback(async () => {
    if (!userId) return;
    const { data } = await supabase
      .from('badges')
      .select('*')
      .eq('user_id', userId)
      .order('earned_at', { ascending: false });
    setEarnedBadges((data ?? []) as UserBadge[]);
    setLoading(false);
  }, [userId, supabase]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!userId) return;
      const { data } = await supabase
        .from('badges')
        .select('*')
        .eq('user_id', userId)
        .order('earned_at', { ascending: false });
      if (!cancelled) {
        setEarnedBadges((data ?? []) as UserBadge[]);
        setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [userId, supabase]);

  const awardBadge = useCallback(async (badgeId: BadgeId) => {
    if (!userId) return;
    // Check if already earned
    const existing = earnedBadges.find((b) => b.badge_id === badgeId);
    if (existing) return;

    const { error } = await supabase.from('badges').insert({
      user_id: userId,
      badge_id: badgeId,
      earned_at: new Date().toISOString(),
    });

    if (!error) {
      triggerCelebration(badgeId);
      await refresh();
    }
  }, [userId, earnedBadges, supabase, triggerCelebration, refresh]);

  const checkMilestones = useCallback(async (progressPercent: number, totalPayments: number, paidOffDebts: number, totalDebts: number, strategy: string) => {
    if (!userId) return;

    if (totalPayments >= 1) await awardBadge('first-payment');
    if (totalDebts >= 1) await awardBadge('first-debt-added');
    if (progressPercent >= 10) await awardBadge('ten-percent');
    if (progressPercent >= 25) await awardBadge('twenty-five-percent');
    if (progressPercent >= 50) await awardBadge('fifty-percent');
    if (progressPercent >= 75) await awardBadge('seventy-five-percent');
    if (paidOffDebts >= 1) await awardBadge('debt-slayer');
    if (paidOffDebts >= totalDebts && totalDebts > 0) await awardBadge('debt-free');
    if (strategy === 'snowball') await awardBadge('snowball-starter');
    if (strategy === 'avalanche') await awardBadge('avalanche-starter');
  }, [userId, awardBadge]);

  return { earnedBadges, loading, checkMilestones, awardBadge, refresh };
}

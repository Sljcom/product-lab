'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { CheckIn } from '@/types/group.types';

export function useGroupFeed(groupId: string) {
  const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFeed = useCallback(async () => {
    const supabase = createClient();
    const { data, error: fetchError } = await supabase
      .from('check_ins')
      .select('*')
      .eq('group_id', groupId)
      .order('created_at', { ascending: false })
      .limit(50);

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setCheckIns((data as CheckIn[]) ?? []);
    }
    setLoading(false);
  }, [groupId]);

  useEffect(() => {
    fetchFeed();

    const supabase = createClient();

    // Subscribe to realtime updates
    const channel = supabase
      .channel(`group-feed-${groupId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'check_ins',
          filter: `group_id=eq.${groupId}`,
        },
        (payload) => {
          const newCheckIn = payload.new as CheckIn;
          setCheckIns((prev) => [newCheckIn, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [groupId, fetchFeed]);

  return { checkIns, loading, error, refetch: fetchFeed };
}

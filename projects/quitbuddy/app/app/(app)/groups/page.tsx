'use client';

import { useState, useEffect } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { GroupCard } from '@/features/groups/GroupCard';
import { Skeleton } from '@/components/ui/Skeleton';
import { createClient } from '@/lib/supabase/client';
import type { Group } from '@/types/group.types';
import type { HabitCategory } from '@/types/habit.types';
import { CATEGORY_LABELS } from '@/types/habit.types';
import { cn } from '@/lib/utils';

const categories: { value: HabitCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'smoking', label: 'Smoking' },
  { value: 'alcohol', label: 'Alcohol' },
  { value: 'social_media', label: 'Social media' },
  { value: 'sugar', label: 'Sugar' },
  { value: 'gambling', label: 'Gambling' },
  { value: 'other', label: 'Other' },
];

export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [myGroupIds, setMyGroupIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<HabitCategory | 'all'>('all');
  const supabase = createClient();

  useEffect(() => {
    loadGroups();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadGroups() {
    const { data: { user } } = await supabase.auth.getUser();

    const { data: allGroups } = await supabase
      .from('groups')
      .select('*, member_count:group_members(count)')
      .eq('is_private', false)
      .order('created_at', { ascending: false })
      .limit(50);

    setGroups((allGroups as Group[]) ?? []);

    if (user) {
      const { data: myMemberships } = await supabase
        .from('group_members')
        .select('group_id')
        .eq('user_id', user.id);

      setMyGroupIds(new Set((myMemberships ?? []).map((m: { group_id: string }) => m.group_id)));
    }

    setLoading(false);
  }

  async function handleJoin(groupId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      window.location.href = '/signup';
      return;
    }

    await supabase.from('group_members').insert({
      group_id: groupId,
      user_id: user.id,
    });

    setMyGroupIds((prev) => new Set([...prev, groupId]));
    window.location.href = `/groups/${groupId}`;
  }

  const filtered =
    filter === 'all'
      ? groups
      : groups.filter((g) => g.habit_category === filter);

  return (
    <PageContainer>
      <h1
        className="text-2xl font-medium text-[#2D3142] mb-2"
        style={{ fontFamily: 'Fraunces, serif' }}
      >
        Support groups
      </h1>
      <p className="text-sm text-[#7A7F88] mb-6">
        Join a small group of people quitting the same thing.
      </p>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-4 px-4 scrollbar-hide">
        {categories.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={cn(
              'shrink-0 px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-150',
              filter === value
                ? 'border-[#4A7C59] bg-[#4A7C59] text-white'
                : 'border-[#E8E4DE] bg-white text-[#7A7F88] hover:border-[#C8C4BE] hover:text-[#2D3142]'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-[#E8E4DE] p-5 space-y-3"
            >
              <Skeleton className="h-5 w-2/5" />
              <Skeleton className="h-4 w-1/4" />
              <Skeleton className="h-9 w-full rounded-xl" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-[#7A7F88]">
            No {filter === 'all' ? '' : CATEGORY_LABELS[filter as HabitCategory]} groups yet.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((group) => (
            <GroupCard
              key={group.id}
              group={group}
              isMember={myGroupIds.has(group.id)}
              onJoin={handleJoin}
            />
          ))}
        </div>
      )}
    </PageContainer>
  );
}

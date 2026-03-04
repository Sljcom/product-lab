'use client';

import { useState, useEffect } from 'react';
import { use } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { CheckInForm } from '@/features/groups/CheckInForm';
import { CheckInPost } from '@/features/groups/CheckInPost';
import { CrisisButton } from '@/features/groups/CrisisButton';
import { CheckInPostSkeleton } from '@/components/ui/Skeleton';
import { useGroupFeed } from '@/hooks/useGroupFeed';
import { createClient } from '@/lib/supabase/client';
import type { CheckInFormData } from '@/lib/validations';
import type { ReactionType } from '@/types/group.types';
import { Users, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Props {
  params: Promise<{ id: string }>;
}

export default function GroupPage({ params }: Props) {
  const { id: groupId } = use(params);
  const { checkIns, loading } = useGroupFeed(groupId);
  const [userId, setUserId] = useState<string>('');
  const [groupName, setGroupName] = useState('Group');
  const [memberCount, setMemberCount] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    loadGroupData();
  }, [groupId]); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadGroupData() {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) setUserId(user.id);

    const { data: group } = await supabase
      .from('groups')
      .select('name, member_count:group_members(count)')
      .eq('id', groupId)
      .single();

    if (group) {
      setGroupName((group as { name: string }).name);
      const mc = (group as { member_count: { count: number }[] }).member_count;
      setMemberCount(mc?.[0]?.count ?? 0);
    }
  }

  async function handleCheckIn(data: CheckInFormData) {
    setSubmitting(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      window.location.href = '/signup';
      return;
    }

    await supabase.from('check_ins').insert({
      group_id: groupId,
      user_id: user.id,
      content: data.content,
      mood: data.mood,
      is_crisis: false,
    });

    setSubmitting(false);
  }

  async function handleReact(checkInId: string, type: ReactionType) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from('reactions').upsert(
      { check_in_id: checkInId, user_id: user.id, reaction_type: type },
      { onConflict: 'check_in_id,user_id,reaction_type' }
    );
  }

  async function handleCrisis(gId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from('check_ins').insert({
      group_id: gId,
      user_id: user.id,
      content: 'I need support right now.',
      mood: 'struggling',
      is_crisis: true,
    });
  }

  return (
    <PageContainer>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Link
          href="/groups"
          className="p-2 rounded-xl hover:bg-[#E8E4DE] transition-colors"
          aria-label="Back to groups"
        >
          <ArrowLeft size={18} className="text-[#7A7F88]" />
        </Link>
        <div>
          <h1
            className="text-lg font-medium text-[#2D3142]"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            {groupName}
          </h1>
          <div className="flex items-center gap-1 text-xs text-[#7A7F88]">
            <Users size={12} />
            <span>{memberCount} members</span>
          </div>
        </div>
      </div>

      {/* Check-in form */}
      <div className="mb-6">
        <CheckInForm
          groupId={groupId}
          onSubmit={handleCheckIn}
          loading={submitting}
        />
      </div>

      {/* Feed */}
      <div className="space-y-3">
        {loading ? (
          <>
            <CheckInPostSkeleton />
            <CheckInPostSkeleton />
            <CheckInPostSkeleton />
          </>
        ) : checkIns.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[#7A7F88] text-sm">
              No check-ins yet. Be the first to post.
            </p>
          </div>
        ) : (
          checkIns.map((checkIn) => (
            <CheckInPost
              key={checkIn.id}
              checkIn={checkIn}
              currentUserId={userId}
              onReact={handleReact}
            />
          ))
        )}
      </div>

      {/* Crisis button */}
      <CrisisButton groupId={groupId} onSend={handleCrisis} />
    </PageContainer>
  );
}

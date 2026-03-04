import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Users, Lock } from 'lucide-react';
import { CATEGORY_LABELS } from '@/types/habit.types';
import type { Group } from '@/types/group.types';
import Link from 'next/link';

interface GroupCardProps {
  group: Group;
  isMember?: boolean;
  onJoin?: (groupId: string) => void;
}

export function GroupCard({ group, isMember = false, onJoin }: GroupCardProps) {
  const memberCount = group.member_count ?? 0;
  const spotsLeft = group.max_members - memberCount;

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3
                className="text-base font-medium text-[#2D3142] truncate"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                {group.name}
              </h3>
              {group.is_private && (
                <Lock
                  size={12}
                  className="text-[#7A7F88] shrink-0"
                  aria-label="Private group"
                />
              )}
            </div>
            <span className="text-xs text-[#7A7F88]">
              {CATEGORY_LABELS[group.habit_category]}
            </span>
          </div>
        </div>

        {/* Members */}
        <div className="flex items-center gap-1.5 text-sm text-[#7A7F88]">
          <Users size={14} />
          <span>
            {memberCount}/{group.max_members} members
            {spotsLeft > 0 && (
              <span className="text-[#4A7C59] ml-1">· {spotsLeft} spots open</span>
            )}
          </span>
        </div>

        {/* Action */}
        {isMember ? (
          <Link href={`/groups/${group.id}`}>
            <Button variant="secondary" fullWidth size="sm">
              Open group
            </Button>
          </Link>
        ) : (
          <Button
            variant={spotsLeft > 0 ? 'primary' : 'secondary'}
            fullWidth
            size="sm"
            disabled={spotsLeft === 0}
            onClick={() => onJoin?.(group.id)}
          >
            {spotsLeft > 0 ? 'Join group' : 'Full'}
          </Button>
        )}
      </div>
    </Card>
  );
}

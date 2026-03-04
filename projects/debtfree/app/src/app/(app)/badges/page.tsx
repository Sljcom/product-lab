'use client';

import { useAuth } from '@/features/auth/use-auth';
import { useMilestones } from '@/features/milestones/use-milestones';
import { BadgeGrid } from '@/features/milestones/badge-grid';

export default function BadgesPage() {
  const { user } = useAuth();
  const { earnedBadges, loading } = useMilestones(user?.id);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-gray-900">Your Badges</h1>
        <p className="mt-1 text-sm text-gray-500">Earn badges as you pay off your debt. Each milestone brings a new achievement!</p>
      </div>
      <BadgeGrid earnedBadges={earnedBadges} />
    </div>
  );
}

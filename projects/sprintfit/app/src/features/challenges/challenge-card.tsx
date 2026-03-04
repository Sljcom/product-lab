"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ACTIVITY_TYPES } from "@/lib/constants";
import { daysRemaining, formatDateShort } from "@/lib/utils";
import type { Challenge } from "@/types/challenge";
import { Calendar, Users } from "lucide-react";
import Link from "next/link";

interface ChallengeCardProps {
  challenge: Challenge;
  userPosition?: number;
  showJoinCta?: boolean;
}

export function ChallengeCard({ challenge, userPosition, showJoinCta }: ChallengeCardProps) {
  const activityInfo = ACTIVITY_TYPES.find((a) => a.value === challenge.activity_type);
  const remaining = daysRemaining(challenge.end_date);

  const statusBadge = {
    upcoming: { label: "Upcoming", variant: "info" as const },
    active: { label: `${remaining}d left`, variant: "success" as const },
    completed: { label: "Completed", variant: "default" as const },
  }[challenge.status];

  return (
    <Link href={`/challenges/${challenge.id}`}>
      <Card className="transition-shadow hover:shadow-md">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{activityInfo?.icon === "Footprints" ? "\u{1F3C3}" : "\u{1F4AA}"}</span>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                {challenge.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {activityInfo?.label ?? challenge.activity_type}
              </p>
            </div>
          </div>
          <Badge variant={statusBadge.variant}>{statusBadge.label}</Badge>
        </div>

        <div className="mt-3 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {challenge.participant_count}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {formatDateShort(challenge.start_date)} - {formatDateShort(challenge.end_date)}
          </span>
        </div>

        {userPosition !== undefined && (
          <p className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
            #{userPosition} on leaderboard
          </p>
        )}

        {showJoinCta && (
          <p className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
            Join challenge →
          </p>
        )}
      </Card>
    </Link>
  );
}

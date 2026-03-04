"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ACTIVITY_TYPES } from "@/lib/constants";
import { daysRemaining, daysBetween, formatDate } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { Challenge } from "@/types/challenge";
import { Calendar, Copy, Users } from "lucide-react";
import { useToast } from "@/components/ui/toast";

interface ChallengeHeaderProps {
  challenge: Challenge;
  isParticipant: boolean;
  isCreator: boolean;
  onJoin: () => void;
  onLeave: () => void;
  isJoining: boolean;
}

export function ChallengeHeader({
  challenge,
  isParticipant,
  isCreator,
  onJoin,
  onLeave,
  isJoining,
}: ChallengeHeaderProps) {
  const { showToast } = useToast();
  const activityInfo = ACTIVITY_TYPES.find((a) => a.value === challenge.activity_type);
  const remaining = daysRemaining(challenge.end_date);
  const totalDays = daysBetween(challenge.start_date, challenge.end_date);
  const elapsed = totalDays - remaining;

  function handleCopyLink() {
    const url = `${window.location.origin}/c/${challenge.slug}`;
    navigator.clipboard.writeText(url);
    showToast("Link copied to clipboard!");
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {challenge.title}
            </h1>
            <Badge variant={challenge.status === "active" ? "success" : "default"}>
              {challenge.status}
            </Badge>
          </div>
          {challenge.description && (
            <p className="mt-1 text-gray-600 dark:text-gray-400">
              {challenge.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
        <span>{activityInfo?.label ?? challenge.activity_type}</span>
        <span className="flex items-center gap-1">
          <Users className="h-4 w-4" />
          {challenge.participant_count} participants
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="h-4 w-4" />
          {formatDate(challenge.start_date)} - {formatDate(challenge.end_date)}
        </span>
        {challenge.daily_goal && (
          <span>
            Daily goal: {challenge.daily_goal} {challenge.unit}
          </span>
        )}
      </div>

      {challenge.status === "active" && (
        <ProgressBar
          value={elapsed}
          max={totalDays}
          label={`Day ${elapsed} of ${totalDays}`}
          showPercentage
        />
      )}

      <div className="flex gap-2">
        {!isParticipant && challenge.status !== "completed" && (
          <Button onClick={onJoin} isLoading={isJoining} size="lg">
            Join Challenge
          </Button>
        )}
        {isParticipant && !isCreator && (
          <Button variant="ghost" size="sm" onClick={onLeave}>
            Leave Challenge
          </Button>
        )}
        <Button variant="secondary" size="sm" onClick={handleCopyLink}>
          <Copy className="mr-1.5 h-4 w-4" />
          Share Link
        </Button>
      </div>
    </div>
  );
}

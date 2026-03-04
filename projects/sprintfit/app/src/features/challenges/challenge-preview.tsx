import { Badge } from "@/components/ui/badge";
import { ACTIVITY_TYPES } from "@/lib/constants";
import { daysRemaining, formatDate } from "@/lib/utils";
import type { Challenge } from "@/types/challenge";
import { Calendar, Users } from "lucide-react";
import Link from "next/link";

interface ChallengePreviewProps {
  challenge: Challenge;
  topParticipants: { display_name: string; total_value: number }[];
}

export function ChallengePreview({ challenge, topParticipants }: ChallengePreviewProps) {
  const activityInfo = ACTIVITY_TYPES.find((a) => a.value === challenge.activity_type);
  const remaining = daysRemaining(challenge.end_date);

  return (
    <div className="mx-auto max-w-lg space-y-6 p-4">
      <div className="space-y-2 text-center">
        <Badge variant={challenge.status === "active" ? "success" : "default"}>
          {challenge.status === "active" ? `${remaining} days left` : challenge.status}
        </Badge>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          {challenge.title}
        </h1>
        {challenge.description && (
          <p className="text-gray-600 dark:text-gray-400">{challenge.description}</p>
        )}
      </div>

      <div className="flex justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
        <span className="flex items-center gap-1">
          {activityInfo?.label ?? challenge.activity_type}
        </span>
        <span className="flex items-center gap-1">
          <Users className="h-4 w-4" />
          {challenge.participant_count} joined
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="h-4 w-4" />
          {formatDate(challenge.start_date)}
        </span>
      </div>

      {topParticipants.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
          <h3 className="mb-3 text-sm font-medium text-gray-500 dark:text-gray-400">
            Leaderboard Preview
          </h3>
          <div className="space-y-2">
            {topParticipants.slice(0, 3).map((p, i) => (
              <div
                key={p.display_name}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-2">
                  <span>
                    {i === 0 ? "\u{1F947}" : i === 1 ? "\u{1F948}" : "\u{1F949}"}
                  </span>
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {p.display_name}
                  </span>
                </span>
                <span className="text-gray-500 dark:text-gray-400">
                  {p.total_value.toLocaleString()} {challenge.unit}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <Link
        href={`/login?redirect=/challenges/${challenge.id}`}
        className="block w-full rounded-lg bg-emerald-600 px-6 py-3 text-center text-lg font-semibold text-white transition-colors hover:bg-emerald-700"
      >
        Join This Challenge
      </Link>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        Free to join. No credit card required.
      </p>
    </div>
  );
}

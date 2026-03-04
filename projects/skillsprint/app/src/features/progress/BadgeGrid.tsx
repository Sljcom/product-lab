import { Award } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface BadgeGridProps {
  completedSprintCount: number;
  totalXP: number;
  longestStreak: number;
}

function getBadges(completedSprintCount: number, totalXP: number, longestStreak: number) {
  const badges = [];

  if (completedSprintCount >= 1) {
    badges.push({ name: "First Sprint", description: "Completed your first sprint", earned: true });
  }
  if (completedSprintCount >= 5) {
    badges.push({ name: "Sprint Master", description: "Completed 5 sprints", earned: true });
  }
  if (completedSprintCount >= 10) {
    badges.push({ name: "Knowledge Seeker", description: "Completed 10 sprints", earned: true });
  }
  if (totalXP >= 500) {
    badges.push({ name: "XP Hunter", description: "Earned 500+ XP", earned: true });
  }
  if (totalXP >= 5000) {
    badges.push({ name: "XP Legend", description: "Earned 5,000+ XP", earned: true });
  }
  if (longestStreak >= 7) {
    badges.push({ name: "Week Warrior", description: "7-day streak", earned: true });
  }
  if (longestStreak >= 30) {
    badges.push({ name: "Monthly Maven", description: "30-day streak", earned: true });
  }

  // Add locked badges to show what's achievable
  if (completedSprintCount < 1) {
    badges.push({ name: "First Sprint", description: "Complete your first sprint", earned: false });
  }
  if (longestStreak < 7) {
    badges.push({ name: "Week Warrior", description: "Maintain a 7-day streak", earned: false });
  }
  if (totalXP < 500) {
    badges.push({ name: "XP Hunter", description: "Earn 500+ XP", earned: false });
  }

  return badges;
}

export function BadgeGrid({ completedSprintCount, totalXP, longestStreak }: BadgeGridProps) {
  const badges = getBadges(completedSprintCount, totalXP, longestStreak);

  return (
    <Card>
      <h3 className="mb-4 text-sm font-semibold text-gray-700">Badges</h3>
      <div className="grid grid-cols-3 gap-3">
        {badges.map((badge) => (
          <div
            key={badge.name}
            className={`flex flex-col items-center gap-1 rounded-xl p-3 text-center ${
              badge.earned ? "bg-primary-50" : "bg-gray-50 opacity-40"
            }`}
          >
            <Award
              className={`size-8 ${
                badge.earned ? "text-primary-600" : "text-gray-300"
              }`}
            />
            <span className="text-xs font-medium text-gray-700">
              {badge.name}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

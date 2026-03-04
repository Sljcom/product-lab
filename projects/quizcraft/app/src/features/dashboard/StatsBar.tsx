import Card from "@/components/ui/Card";
import type { Profile } from "@/types/database";
import { formatScore, formatAccuracy } from "@/lib/utils";

interface StatsBarProps {
  profile: Profile;
}

function StatsBar({ profile }: StatsBarProps) {
  const winRate =
    profile.games_played > 0
      ? formatAccuracy(profile.games_won, profile.games_played)
      : "0%";

  return (
    <Card>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-violet-600">
            {profile.games_played}
          </p>
          <p className="text-xs text-gray-500">Games Played</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">
            {profile.games_won}
          </p>
          <p className="text-xs text-gray-500">Wins</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-yellow-600">{winRate}</p>
          <p className="text-xs text-gray-500">Win Rate</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-indigo-600">
            {formatScore(profile.total_score)}
          </p>
          <p className="text-xs text-gray-500">Total Score</p>
        </div>
      </div>
    </Card>
  );
}

export default StatsBar;

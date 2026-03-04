import { Link } from "react-router-dom";
import { Trophy } from "lucide-react";
import Badge from "@/components/ui/Badge";
import { formatScore, timeAgo } from "@/lib/utils";

interface RecentGame {
  id: string;
  game_id: string;
  display_name: string;
  score: number;
  correct_count: number;
  joined_at: string;
  game?: {
    code: string;
    status: string;
    deck?: {
      title: string;
    } | null;
  } | null;
}

interface RecentGameCardProps {
  game: RecentGame;
  rank?: number;
}

function RecentGameCard({ game, rank }: RecentGameCardProps) {
  const deckTitle = game.game?.deck?.title ?? "Unknown Quiz";
  const gameStatus = game.game?.status ?? "finished";

  return (
    <Link
      to={`/game/${game.game_id}/results`}
      className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-sm"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
          <Trophy size={20} />
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-medium text-gray-900">{deckTitle}</h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
            <span>{formatScore(game.score)} pts</span>
            <span>&middot;</span>
            <span>{game.correct_count} correct</span>
            <span>&middot;</span>
            <span>{timeAgo(game.joined_at)}</span>
          </div>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 ml-2">
        {rank !== undefined && rank <= 3 && (
          <span className="text-lg">
            {rank === 1 ? "🥇" : rank === 2 ? "🥈" : "🥉"}
          </span>
        )}
        <Badge
          label={gameStatus === "finished" ? "Completed" : "In Progress"}
          color={gameStatus === "finished" ? "green" : "yellow"}
        />
      </div>
    </Link>
  );
}

export default RecentGameCard;

import clsx from "clsx";
import { formatScore } from "@/lib/utils";
import type { PlayerState } from "@/types/game";

interface LeaderboardProps {
  players: PlayerState[];
  currentPlayerId: string | null;
  maxDisplay?: number;
}

function Leaderboard({ players, currentPlayerId, maxDisplay }: LeaderboardProps) {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const displayed = maxDisplay ? sorted.slice(0, maxDisplay) : sorted;
  const medals = ["🥇", "🥈", "🥉"];

  if (displayed.length === 0) {
    return <p className="py-4 text-center text-sm text-gray-400">No players yet</p>;
  }

  return (
    <ol className="flex flex-col gap-2" role="list" aria-label="Leaderboard">
      {displayed.map((player, idx) => (
        <li
          key={player.id}
          className={clsx(
            "flex items-center justify-between rounded-xl px-4 py-3",
            player.id === currentPlayerId
              ? "bg-violet-50 ring-2 ring-violet-300"
              : "bg-white"
          )}
        >
          <div className="flex items-center gap-3">
            <span className="w-8 text-center text-lg">
              {idx < 3 ? medals[idx] : <span className="text-sm text-gray-400">{idx + 1}</span>}
            </span>
            <span
              className={clsx(
                "font-semibold",
                player.id === currentPlayerId ? "text-violet-700" : "text-gray-900"
              )}
            >
              {player.displayName}
            </span>
          </div>
          <span className="font-bold text-gray-700">{formatScore(player.score)}</span>
        </li>
      ))}
    </ol>
  );
}

export default Leaderboard;

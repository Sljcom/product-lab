import { Link } from "react-router-dom";
import type { GameResult } from "@/types/game";

interface GameHistoryListProps {
  games: GameResult[];
}

function GameHistoryList({ games }: GameHistoryListProps) {
  if (games.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-slate-200 py-12 text-center">
        <p className="text-4xl mb-3">🎲</p>
        <p className="text-slate-500">No games yet. Create a room and play!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {games.map((game) => (
        <Link
          key={game.id}
          to={`/games/${game.id}`}
          className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">{game.name}</h3>
              <p className="text-sm text-slate-500">
                {new Date(game.played_at).toLocaleDateString()} &middot;{" "}
                {game.player_count} players
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-amber-600">
                🏆 {game.winner_name}
              </p>
              <p className="text-xs text-slate-400">{game.room_code}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default GameHistoryList;

import { getInitials } from "@/lib/utils";
import type { PlayerState } from "@/types/game";

interface PlayerListProps {
  players: PlayerState[];
}

function PlayerList({ players }: PlayerListProps) {
  if (players.length === 0) {
    return (
      <p className="py-8 text-center text-gray-400">
        Waiting for players to join...
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {players.map((player) => (
        <div
          key={player.id}
          className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
            {getInitials(player.displayName)}
          </div>
          <span className="text-sm font-medium text-gray-700">
            {player.displayName}
          </span>
        </div>
      ))}
    </div>
  );
}

export default PlayerList;

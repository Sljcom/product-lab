import { Crown, Wifi, WifiOff } from "lucide-react";
import clsx from "clsx";
import Badge from "@/components/Badge";
import type { Player } from "@/types/game";

interface PlayerListProps {
  players: Player[];
  currentPlayerId: string;
}

function PlayerList({ players, currentPlayerId }: PlayerListProps) {
  return (
    <div className="space-y-2">
      {players.map((player, i) => (
        <div
          key={player.id}
          className={clsx(
            "flex items-center gap-3 rounded-[var(--radius-btn)] px-3 py-2.5 transition-colors",
            player.id === currentPlayerId
              ? "bg-violet-500/10 border border-violet-400/20"
              : "bg-charcoal border border-slate-soft/30",
          )}
        >
          {/* Avatar circle */}
          <div
            className={clsx(
              "flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold shrink-0",
              AVATAR_COLORS[i % AVATAR_COLORS.length],
            )}
          >
            {player.name.charAt(0).toUpperCase()}
          </div>

          <span className="flex-1 font-medium truncate">
            {player.name}
            {player.id === currentPlayerId && (
              <span className="text-lavender text-xs ml-1">(you)</span>
            )}
          </span>

          {player.isHost && (
            <Badge variant="orange">
              <Crown className="size-3" />
              Host
            </Badge>
          )}

          {player.isConnected ? (
            <Wifi className="size-3.5 text-emerald-500" />
          ) : (
            <WifiOff className="size-3.5 text-red-500" />
          )}
        </div>
      ))}
    </div>
  );
}

const AVATAR_COLORS = [
  "bg-violet-500 text-white",
  "bg-pink-500 text-white",
  "bg-orange-500 text-white",
  "bg-emerald-500 text-white",
  "bg-blue-500 text-white",
  "bg-amber-500 text-white",
  "bg-cyan-500 text-white",
  "bg-rose-500 text-white",
];

export default PlayerList;

import { motion } from "framer-motion";
import clsx from "clsx";
import PlayerAvatar from "@/components/PlayerAvatar";

interface PlayerCardProps {
  name: string;
  color: string;
  score: number;
  isCurrentTurn: boolean;
  isDisconnected: boolean;
  rank?: number;
  onAddPoints: (value: number) => void;
  pointIncrement: number;
  isHost: boolean;
  isSelf: boolean;
}

function PlayerCard({
  name,
  color,
  score,
  isCurrentTurn,
  isDisconnected,
  rank,
  onAddPoints,
  pointIncrement,
  isHost,
  isSelf,
}: PlayerCardProps) {
  const canEdit = isHost || isSelf;

  return (
    <motion.div
      layout
      className={clsx(
        "rounded-2xl border-2 bg-white p-4 shadow-sm transition-all",
        isCurrentTurn ? "border-amber-400 shadow-amber-100" : "border-slate-200"
      )}
    >
      <div className="flex items-center gap-3">
        <PlayerAvatar
          name={name}
          color={color}
          size="md"
          isCurrentTurn={isCurrentTurn}
          isDisconnected={isDisconnected}
        />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-900">{name}</span>
            {rank !== undefined && (
              <span className="text-xs text-slate-400">#{rank}</span>
            )}
            {isCurrentTurn && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                Turn
              </span>
            )}
          </div>
          <motion.div
            key={score}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-2xl font-black text-slate-900"
          >
            {score}
          </motion.div>
        </div>

        {canEdit && (
          <div className="flex flex-col gap-1">
            <button
              onClick={() => onAddPoints(pointIncrement)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-lg font-bold text-emerald-700 transition-colors hover:bg-emerald-200 active:bg-emerald-300"
              aria-label={`Add ${pointIncrement} points`}
            >
              +
            </button>
            <button
              onClick={() => onAddPoints(-pointIncrement)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-lg font-bold text-red-700 transition-colors hover:bg-red-200 active:bg-red-300"
              aria-label={`Subtract ${pointIncrement} points`}
            >
              &minus;
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default PlayerCard;

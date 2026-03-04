import { Play, Heart, Eye, Shuffle } from "lucide-react";
import clsx from "clsx";
import Badge from "@/components/ui/Badge";
import type { Beat } from "@/types/beat";
import { formatRelativeTime } from "@/lib/utils";

interface BeatCardProps {
  beat: Beat;
  onPlay?: () => void;
  onVote?: () => void;
}

function BeatCard({ beat, onPlay, onVote }: BeatCardProps) {
  return (
    <div className="bg-bg-surface border border-border rounded-[var(--radius-lg)] p-4 hover:border-border-hover transition-all duration-150 hover:-translate-y-0.5">
      {/* Mini grid visualization */}
      <div className="mb-3 p-2 bg-bg-primary rounded-[var(--radius-md)]">
        <MiniGrid pattern={beat.pattern} />
      </div>

      {/* Info */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-heading text-sm font-semibold text-text-bright truncate">
            {beat.name}
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            {formatRelativeTime(beat.createdAt)}
          </p>
        </div>
        <Badge variant="muted">{beat.bpm} BPM</Badge>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
        <div className="flex items-center gap-3 text-xs text-text-muted">
          <button
            onClick={onPlay}
            className="flex items-center gap-1 hover:text-violet transition-colors"
          >
            <Play className="size-3.5" />
            <span>{beat.playCount}</span>
          </button>
          <span className="flex items-center gap-1">
            <Eye className="size-3.5" />
            {beat.playCount}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onVote}
            className="flex items-center gap-1 text-xs text-text-muted hover:text-pink transition-colors"
          >
            <Heart className="size-3.5" />
            <span>{beat.voteCount}</span>
          </button>
          <button className="text-text-muted hover:text-cyan transition-colors">
            <Shuffle className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface MiniGridProps {
  pattern: boolean[][];
}

function MiniGrid({ pattern }: MiniGridProps) {
  const colors = ["bg-violet", "bg-pink", "bg-cyan", "bg-lime"];
  return (
    <div className="flex flex-col gap-[1px]">
      {pattern.map((row, rowIdx) => (
        <div key={rowIdx} className="flex gap-[1px]">
          {row.map((cell, colIdx) => (
            <div
              key={colIdx}
              className={clsx(
                "w-2 h-2 rounded-[1px]",
                cell ? colors[rowIdx % 4] : "bg-bg-elevated/60",
              )}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default BeatCard;

import clsx from "clsx";
import { useGameState } from "./useGameState";
import { PiecePreview } from "./PiecePreview";

export function GameHUD() {
  const score = useGameState((s) => s.board.score);
  const level = useGameState((s) => s.board.level);
  const linesCleared = useGameState((s) => s.board.linesCleared);
  const combo = useGameState((s) => s.board.combo);
  const nextPieces = useGameState((s) => s.nextPieces);
  const heldPiece = useGameState((s) => s.heldPiece);
  const elapsedMs = useGameState((s) => s.elapsedMs);

  const minutes = Math.floor(elapsedMs / 60000);
  const seconds = Math.floor((elapsedMs % 60000) / 1000);
  const timeStr = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  return (
    <div className="flex flex-col gap-3 w-32">
      {/* Hold Piece */}
      <div className="bg-bg-card border border-border rounded-lg p-2">
        <div className="text-xs text-text-secondary uppercase tracking-wider mb-1">Hold</div>
        {heldPiece ? (
          <PiecePreview pieceId={heldPiece} size={16} />
        ) : (
          <div className="h-12 flex items-center justify-center text-text-secondary text-xs">
            —
          </div>
        )}
      </div>

      {/* Next Pieces */}
      <div className="bg-bg-card border border-border rounded-lg p-2">
        <div className="text-xs text-text-secondary uppercase tracking-wider mb-1">Next</div>
        <div className="flex flex-col gap-2">
          {nextPieces.slice(0, 3).map((pieceId, i) => (
            <PiecePreview key={`${pieceId}-${i}`} pieceId={pieceId} size={i === 0 ? 16 : 12} />
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-bg-card border border-border rounded-lg p-2 space-y-2">
        <StatRow label="Score" value={score.toLocaleString()} />
        <StatRow label="Level" value={level.toString()} />
        <StatRow label="Lines" value={linesCleared.toString()} />
        <StatRow label="Time" value={timeStr} />
        {combo > 0 && (
          <div className={clsx(
            "text-center font-bold text-sm",
            combo >= 4 ? "text-accent" : "text-warning"
          )}>
            {combo}x COMBO
          </div>
        )}
      </div>
    </div>
  );
}

interface StatRowProps {
  label: string;
  value: string;
}

function StatRow({ label, value }: StatRowProps) {
  return (
    <div>
      <div className="text-xs text-text-secondary uppercase tracking-wider">{label}</div>
      <div className="text-sm font-mono font-bold">{value}</div>
    </div>
  );
}

import { useState } from "react";
import { usePlayerStore } from "@/stores/usePlayerStore";
import { useRoomStore } from "@/stores/useRoomStore";
import { useGameStore } from "@/stores/useGameStore";
import { getSessionId } from "@/lib/utils";
import Button from "@/components/ui/Button";
import clsx from "clsx";

interface CategoryScoringProps {
  onAddPoints: (playerId: string, value: number, category: string) => void;
}

function CategoryScoring({ onAddPoints }: CategoryScoringProps) {
  const room = useRoomStore((s) => s.room);
  const players = usePlayerStore((s) => s.players);
  const playerScores = useGameStore((s) => s.playerScores);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  if (!room || room.categories.length === 0) return null;

  const sessionId = getSessionId();
  const isHost = room.host_session_id === sessionId;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {room.categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
            className={clsx(
              "rounded-full px-3 py-1 text-sm font-medium transition-colors",
              cat === selectedCategory
                ? "bg-indigo-500 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {selectedCategory && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="mb-3 font-semibold text-slate-900">
            {selectedCategory}
          </h3>
          <div className="space-y-2">
            {players.map((player) => {
              const ps = playerScores.find((s) => s.player_id === player.id);
              const catScore = ps?.categories[selectedCategory] ?? 0;
              const canEdit =
                isHost || player.session_id === sessionId;

              return (
                <div
                  key={player.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: player.color }}
                    />
                    <span className="text-sm text-slate-700">
                      {player.display_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="min-w-[2rem] text-right font-semibold text-slate-900">
                      {catScore}
                    </span>
                    {canEdit && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            onAddPoints(player.id, -1, selectedCategory)
                          }
                        >
                          -
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            onAddPoints(player.id, 1, selectedCategory)
                          }
                        >
                          +
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default CategoryScoring;

import { usePlayerStore } from "@/stores/usePlayerStore";
import { useGameStore } from "@/stores/useGameStore";
import { getSessionId } from "@/lib/utils";
import { useRoomStore } from "@/stores/useRoomStore";
import Button from "@/components/ui/Button";

interface RoundTrackerProps {
  onAddPoints: (playerId: string, value: number, round: number) => void;
  onNextRound: () => void;
}

function RoundTracker({ onAddPoints, onNextRound }: RoundTrackerProps) {
  const room = useRoomStore((s) => s.room);
  const players = usePlayerStore((s) => s.players);
  const playerScores = useGameStore((s) => s.playerScores);
  const currentRound = useGameStore((s) => s.currentRound);

  if (!room) return null;

  const sessionId = getSessionId();
  const isHost = room.host_session_id === sessionId;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">
          Round {currentRound}
        </h3>
        {isHost && (
          <Button variant="secondary" size="sm" onClick={onNextRound}>
            Next Round
          </Button>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="space-y-3">
          {players.map((player) => {
            const ps = playerScores.find((s) => s.player_id === player.id);
            const roundScore = ps?.rounds[currentRound] ?? 0;
            const canEdit = isHost || player.session_id === sessionId;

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
                  <span className="text-xs text-slate-400">
                    (Total: {ps?.total ?? 0})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="min-w-[2rem] text-right font-semibold text-slate-900">
                    {roundScore}
                  </span>
                  {canEdit && (
                    <>
                      <button
                        onClick={() =>
                          onAddPoints(
                            player.id,
                            -room.point_increment,
                            currentRound
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 text-sm font-bold text-red-700 hover:bg-red-200"
                      >
                        -
                      </button>
                      <button
                        onClick={() =>
                          onAddPoints(
                            player.id,
                            room.point_increment,
                            currentRound
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-sm font-bold text-emerald-700 hover:bg-emerald-200"
                      >
                        +
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default RoundTracker;

import { usePlayerStore } from "@/stores/usePlayerStore";
import { useRoomStore } from "@/stores/useRoomStore";
import { getSessionId } from "@/lib/utils";
import PlayerAvatar from "@/components/PlayerAvatar";
import Button from "@/components/ui/Button";

interface TurnIndicatorProps {
  onNextTurn: () => void;
}

function TurnIndicator({ onNextTurn }: TurnIndicatorProps) {
  const room = useRoomStore((s) => s.room);
  const players = usePlayerStore((s) => s.players);

  if (!room || players.length === 0) return null;

  const currentPlayer = players.find((p) => p.position === room.current_turn);
  if (!currentPlayer) return null;

  const sessionId = getSessionId();
  const isHost = room.host_session_id === sessionId;
  const isCurrentPlayer = currentPlayer.session_id === sessionId;

  return (
    <div className="flex items-center justify-between rounded-2xl border-2 border-amber-200 bg-amber-50 p-4">
      <div className="flex items-center gap-3">
        <PlayerAvatar
          name={currentPlayer.display_name}
          color={currentPlayer.color}
          size="sm"
          isCurrentTurn
        />
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-amber-600">
            Current Turn
          </p>
          <p className="font-semibold text-slate-900">
            {isCurrentPlayer ? "Your turn!" : currentPlayer.display_name}
          </p>
        </div>
      </div>

      {(isHost || isCurrentPlayer) && (
        <Button variant="secondary" size="sm" onClick={onNextTurn}>
          Next Turn
        </Button>
      )}
    </div>
  );
}

export default TurnIndicator;

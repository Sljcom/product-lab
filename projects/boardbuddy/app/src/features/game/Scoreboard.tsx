import { usePlayerStore } from "@/stores/usePlayerStore";
import { useRoomStore } from "@/stores/useRoomStore";
import { useGameStore } from "@/stores/useGameStore";
import { getSessionId } from "@/lib/utils";
import PlayerCard from "./PlayerCard";

interface ScoreboardProps {
  onAddPoints: (playerId: string, value: number) => void;
}

function Scoreboard({ onAddPoints }: ScoreboardProps) {
  const room = useRoomStore((s) => s.room);
  const players = usePlayerStore((s) => s.players);
  const playerScores = useGameStore((s) => s.playerScores);

  if (!room) return null;

  const sessionId = getSessionId();
  const isHost = room.host_session_id === sessionId;

  const sortedScores = [...playerScores].sort((a, b) => {
    if (room.scoring_format === "points_down") return a.total - b.total;
    return b.total - a.total;
  });

  return (
    <div className="space-y-3">
      {players.map((player) => {
        const ps = playerScores.find((s) => s.player_id === player.id);
        const rankIndex = sortedScores.findIndex(
          (s) => s.player_id === player.id
        );

        return (
          <PlayerCard
            key={player.id}
            name={player.display_name}
            color={player.color}
            score={ps?.total ?? 0}
            isCurrentTurn={player.position === room.current_turn}
            isDisconnected={!player.is_connected}
            rank={rankIndex >= 0 ? rankIndex + 1 : undefined}
            onAddPoints={(value) => onAddPoints(player.id, value)}
            pointIncrement={room.point_increment}
            isHost={isHost}
            isSelf={player.session_id === sessionId}
          />
        );
      })}
    </div>
  );
}

export default Scoreboard;

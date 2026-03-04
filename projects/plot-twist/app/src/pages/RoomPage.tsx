import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGameStore } from "@/store/gameStore";
import { useGameChannel } from "@/hooks/useGameChannel";
import GameShell from "@/features/game/GameShell";
import NavBar from "@/components/NavBar";

function RoomPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const roomCode = useGameStore((s) => s.roomCode);
  const playerName = useGameStore((s) => s.playerName);
  const playerId = useGameStore((s) => s.playerId);
  const isHost = useGameStore((s) => s.isHost);
  const addPlayer = useGameStore((s) => s.addPlayer);

  const { broadcast } = useGameChannel(code ?? "");

  useEffect(() => {
    if (!code || !/^[A-Z]{4}$/.test(code)) {
      navigate("/");
      return;
    }

    if (!playerName) {
      navigate("/");
      return;
    }

    // If joining (not host), broadcast join
    if (!isHost() && code === roomCode) {
      const player = {
        id: playerId,
        name: playerName,
        isHost: false,
        score: 0,
        isConnected: true,
        joinedAt: Date.now(),
      };
      addPlayer(player);
      broadcast({
        type: "player_joined",
        payload: player as unknown as Record<string, unknown>,
        senderId: playerId,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  if (!code || !playerName) return null;

  return (
    <div className="min-h-screen">
      <NavBar />
      <GameShell />
    </div>
  );
}

export default RoomPage;

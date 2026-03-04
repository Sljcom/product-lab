import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useRoomStore } from "@/stores/useRoomStore";
import { useGameStore } from "@/stores/useGameStore";
import ConfettiOverlay from "@/components/ConfettiOverlay";
import PlayerAvatar from "@/components/PlayerAvatar";
import Button from "@/components/ui/Button";
import { ordinalSuffix } from "@/lib/utils";

function GameSummary() {
  const navigate = useNavigate();
  const room = useRoomStore((s) => s.room);
  const playerScores = useGameStore((s) => s.playerScores);

  const rankings = useMemo(() => {
    const sorted = [...playerScores].sort((a, b) => {
      if (room?.scoring_format === "points_down") return a.total - b.total;
      return b.total - a.total;
    });
    return sorted;
  }, [playerScores, room?.scoring_format]);

  const winner = rankings[0];

  if (!room || !winner) return null;

  return (
    <div className="flex flex-col items-center py-8 text-center">
      <ConfettiOverlay isActive />

      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="mb-4 text-6xl"
      >
        🏆
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-1 text-3xl font-extrabold text-slate-900"
      >
        {winner.display_name} Wins!
      </motion.h1>

      <p className="mb-8 text-slate-500">
        {room.name} &middot; Final Results
      </p>

      <div className="mb-8 w-full max-w-md space-y-3">
        {rankings.map((ps, i) => (
          <motion.div
            key={ps.player_id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <span className="w-8 text-lg font-bold text-slate-400">
              {ordinalSuffix(i + 1)}
            </span>
            <PlayerAvatar name={ps.display_name} color={ps.color} />
            <span className="flex-1 text-left font-semibold text-slate-900">
              {ps.display_name}
            </span>
            <span className="text-xl font-black text-slate-900">
              {ps.total}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" onClick={() => navigate("/")}>
          Home
        </Button>
        <Button onClick={() => navigate("/create")}>New Game</Button>
      </div>
    </div>
  );
}

export default GameSummary;

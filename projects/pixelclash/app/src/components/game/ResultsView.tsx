import { motion } from "framer-motion";
import { Trophy, RotateCcw, Share2 } from "lucide-react";
import { useGameStore } from "@/stores/gameStore";
import { useAuthStore } from "@/stores/authStore";
import { CanvasPreview } from "@/components/canvas/CanvasPreview";
import { Button } from "@/components/ui/Button";
import { WinCelebration } from "@/components/icons/illustrations/WinCelebration";
import { createEmptyGrid } from "@/lib/canvas-utils";

interface ResultsViewProps {
  onPlayAgain: () => void;
}

export function ResultsView({ onPlayAgain }: ResultsViewProps) {
  const {
    winnerId,
    playerGrid,
    opponentGrid,
    playerVotes,
    opponentVotes,
    xpGained,
    rpChange,
    prompt,
  } = useGameStore();
  const { user } = useAuthStore();

  const isWinner = winnerId === "player" || (winnerId !== null && winnerId === user?.id);
  const isTie = winnerId === null;

  const emptyGrid = createEmptyGrid();

  return (
    <div className="flex flex-col items-center gap-6 p-4 max-w-3xl mx-auto text-center">
      {/* Result header */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        {isWinner ? (
          <div>
            <WinCelebration className="w-24 h-24 mx-auto mb-2" />
            <p className="font-pixel text-xl" style={{ color: "#39FF14" }}>
              YOU WIN!
            </p>
          </div>
        ) : isTie ? (
          <div>
            <Trophy className="w-12 h-12 text-amber mx-auto mb-2" />
            <p className="font-pixel text-xl text-amber">TIE GAME!</p>
          </div>
        ) : (
          <div>
            <p className="font-pixel text-xl text-hot-red">YOU LOSE</p>
            <p className="text-ash text-sm font-sans mt-1">Good effort though!</p>
          </div>
        )}
      </motion.div>

      {/* Prompt */}
      <p className="text-ash font-sans text-sm">
        Prompt: <span className="text-white font-semibold">{prompt}</span>
      </p>

      {/* Side by side */}
      <div className="grid grid-cols-2 gap-6 w-full">
        {[
          { grid: playerGrid, votes: playerVotes, label: "Your Art" },
          { grid: opponentGrid ?? emptyGrid, votes: opponentVotes, label: "Their Art" },
        ].map(({ grid, votes, label }) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <CanvasPreview grid={grid} size={160} />
            <p className="text-xs text-ash font-sans">{label}</p>
            <p className="font-pixel text-sm text-white">{votes} votes</p>
          </div>
        ))}
      </div>

      {/* Rewards */}
      <motion.div
        className="flex items-center gap-6 p-4 bg-charcoal border border-dim rounded-xl"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div>
          <p className="text-xs text-fog font-sans">XP Gained</p>
          <p className="font-pixel text-lg text-cyan">+{xpGained}</p>
        </div>
        <div className="w-px h-8 bg-dim" />
        <div>
          <p className="text-xs text-fog font-sans">Rank Points</p>
          <p
            className={`font-pixel text-lg ${
              rpChange >= 0 ? "text-pixel-green" : "text-hot-red"
            }`}
          >
            {rpChange >= 0 ? "+" : ""}{rpChange}
          </p>
        </div>
      </motion.div>

      {/* Actions */}
      <div className="flex gap-3">
        <Button variant="primary" onClick={onPlayAgain}>
          <RotateCcw size={16} />
          Play Again
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            void navigator.share?.({ title: "PixelClash", text: `I drew "${prompt}" in PixelClash!` });
          }}
        >
          <Share2 size={16} />
          Share
        </Button>
      </div>
    </div>
  );
}

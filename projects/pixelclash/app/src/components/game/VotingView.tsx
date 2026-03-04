import { useState, useEffect } from "react";
import { ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";
import { useGameStore } from "@/stores/gameStore";
import { CanvasPreview } from "@/components/canvas/CanvasPreview";
import { Button } from "@/components/ui/Button";
import { useVoting } from "@/hooks/useVoting";
import { Timer } from "@/components/ui/Timer";
import { VOTING_DURATION } from "@/lib/constants";
import { createEmptyGrid } from "@/lib/canvas-utils";

interface VotingViewProps {
  onVotingComplete: () => void;
}

export function VotingView({ onVotingComplete }: VotingViewProps) {
  const {
    matchId,
    prompt,
    playerGrid,
    opponentGrid,
    playerVotes,
    opponentVotes,
    setVotes,
    setPhase,
    setWinner,
    opponentId,
  } = useGameStore();
  const { hasVoted, castVote } = useVoting(matchId);
  const [timeLeft, setTimeLeft] = useState(VOTING_DURATION);

  useEffect(() => {
    if (timeLeft <= 0) {
      // Determine winner by votes
      const winnerId =
        playerVotes > opponentVotes
          ? "player"
          : opponentVotes > playerVotes
          ? opponentId ?? "opponent"
          : null;
      setWinner(winnerId);
      setPhase("results");
      onVotingComplete();
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, playerVotes, opponentVotes, opponentId, setWinner, setPhase, onVotingComplete]);

  const handleVote = async (choice: "player1" | "player2") => {
    await castVote(choice);
    // Update local vote counts for immediate feedback
    if (choice === "player1") {
      setVotes(playerVotes + 1, opponentVotes);
    } else {
      setVotes(playerVotes, opponentVotes + 1);
    }
  };

  const emptyGrid = createEmptyGrid();

  return (
    <div className="flex flex-col items-center gap-6 p-4 max-w-4xl mx-auto">
      <div className="text-center">
        <p className="text-ash text-xs font-sans uppercase tracking-widest mb-1">Vote for the best:</p>
        <p className="font-pixel text-xl text-white">{prompt?.toUpperCase()}</p>
      </div>

      <Timer seconds={timeLeft} />

      {/* Side by side artworks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
        {[
          { grid: playerGrid, votes: playerVotes, label: "You", choice: "player1" as const },
          { grid: opponentGrid ?? emptyGrid, votes: opponentVotes, label: "Opponent", choice: "player2" as const },
        ].map(({ grid, votes, label, choice }, i) => (
          <motion.div
            key={choice}
            className="flex flex-col items-center gap-3"
            initial={{ x: i === 0 ? -40 : 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: "easeOut" }}
          >
            <p className="text-ash text-sm font-sans">{label}</p>
            <CanvasPreview grid={grid} size={200} className="rounded-lg" />
            <div className="flex items-center gap-2">
              <motion.span
                className="font-pixel text-2xl text-white"
                key={votes}
                animate={{ scale: [1.3, 1] }}
                transition={{ duration: 0.2 }}
              >
                {votes}
              </motion.span>
              <span className="text-fog text-sm font-sans">votes</span>
            </div>
            {!hasVoted && (
              <Button
                variant={i === 0 ? "primary" : "outline"}
                onClick={() => void handleVote(choice)}
              >
                <ThumbsUp size={16} />
                Vote This
              </Button>
            )}
          </motion.div>
        ))}
      </div>

      {hasVoted && (
        <p className="text-pixel-green text-sm font-sans">
          Your vote has been cast!
        </p>
      )}
    </div>
  );
}

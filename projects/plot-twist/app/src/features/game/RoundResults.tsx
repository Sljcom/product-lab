import { useEffect } from "react";
import { motion } from "framer-motion";
import { Crown, ThumbsUp } from "lucide-react";
import Card from "@/components/Card";
import Badge from "@/components/Badge";
import Confetti from "@/components/Confetti";
import { useGameStore } from "@/store/gameStore";

interface RoundResultsProps {
  onNext: () => void;
}

function RoundResults({ onNext }: RoundResultsProps) {
  const currentRoundData = useGameStore((s) => s.currentRoundData);
  const getPlayer = useGameStore((s) => s.getPlayer);
  const sortedPlayers = useGameStore((s) => s.sortedPlayers);
  const isHost = useGameStore((s) => s.isHost);
  const round = currentRoundData();
  const ranked = sortedPlayers();

  useEffect(() => {
    if (!isHost()) return;
    const timer = setTimeout(onNext, 8000);
    return () => clearTimeout(timer);
  }, [onNext, isHost]);

  const submissions = round?.submissions ?? [];
  const winningSub = submissions.find((s) => s.playerId === round?.winnerId);

  return (
    <div className="mx-auto max-w-lg px-4 py-6 space-y-6">
      <Confetti active={!!winningSub} count={30} />

      <h2 className="font-heading text-2xl font-bold text-center">
        Round {round?.number} Results
      </h2>

      {/* Winner highlight */}
      {winningSub && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", damping: 15 }}
        >
          <Card glow="pink" className="p-5 text-center">
            <Crown className="size-8 text-orange-500 mx-auto mb-2" />
            <p className="text-xs text-pink-500 font-medium uppercase tracking-wider mb-2">
              Best Twist
            </p>
            <p className="text-lg font-medium leading-relaxed mb-3">
              &ldquo;{winningSub.text}&rdquo;
            </p>
            <p className="text-sm text-lavender">
              by <span className="text-slate-50 font-medium">{getPlayer(winningSub.playerId)?.name}</span>
              {" "} &middot; {winningSub.votes} vote{winningSub.votes !== 1 ? "s" : ""}
            </p>
          </Card>
        </motion.div>
      )}

      {/* All submissions with results */}
      <div className="space-y-2">
        {[...submissions]
          .sort((a, b) => b.votes - a.votes)
          .map((sub) => (
            <motion.div
              key={sub.playerId}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-3 flex items-center gap-3">
                <div className="flex items-center gap-1.5 shrink-0">
                  <ThumbsUp className="size-3.5 text-lavender" />
                  <span className="font-mono font-bold text-sm">{sub.votes}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{sub.text}</p>
                  <p className="text-xs text-lavender">{getPlayer(sub.playerId)?.name}</p>
                </div>
                {sub.playerId === round?.winnerId && (
                  <Badge variant="pink">Winner</Badge>
                )}
              </Card>
            </motion.div>
          ))}
      </div>

      {/* Leaderboard */}
      <Card className="p-4">
        <h3 className="font-heading font-semibold text-sm text-lavender mb-3">Leaderboard</h3>
        <div className="space-y-1.5">
          {ranked.map((player, i) => (
            <div key={player.id} className="flex items-center gap-2 text-sm">
              <span className="font-mono text-lavender w-5 text-right">{i + 1}.</span>
              <span className="flex-1 truncate">{player.name}</span>
              <span className="font-mono font-bold text-violet-400">{player.score}</span>
            </div>
          ))}
        </div>
      </Card>

      {isHost() && (
        <button
          onClick={onNext}
          className="w-full text-center text-sm text-lavender hover:text-slate-50 transition-colors"
        >
          Skip to next round
        </button>
      )}
    </div>
  );
}

export default RoundResults;

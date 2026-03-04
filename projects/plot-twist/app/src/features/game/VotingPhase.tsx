import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ThumbsUp } from "lucide-react";
import clsx from "clsx";
import Card from "@/components/Card";
import CountdownRing from "@/components/CountdownRing";
import { useCountdown } from "@/hooks/useCountdown";
import { useGameStore } from "@/store/gameStore";

interface VotingPhaseProps {
  onVote: (submissionPlayerId: string) => void;
  onTimerEnd: () => void;
}

const VOTING_TIME = 15;

function VotingPhase({ onVote, onTimerEnd }: VotingPhaseProps) {
  const currentRoundData = useGameStore((s) => s.currentRoundData);
  const playerId = useGameStore((s) => s.playerId);
  const hasVotedFn = useGameStore((s) => s.hasVoted);
  const round = currentRoundData();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  const { seconds, start } = useCountdown({
    initialSeconds: VOTING_TIME,
    onComplete: onTimerEnd,
  });

  useEffect(() => {
    start();
  }, [start]);

  useEffect(() => {
    if (hasVotedFn()) setHasVoted(true);
  }, [hasVotedFn]);

  const handleVote = (submissionPlayerId: string) => {
    if (hasVoted || submissionPlayerId === playerId) return;
    setSelectedId(submissionPlayerId);
    setHasVoted(true);
    onVote(submissionPlayerId);
  };

  const submissions = round?.submissions ?? [];

  return (
    <div className="mx-auto max-w-lg px-4 py-6 space-y-4">
      {/* Prompt reference */}
      <Card className="p-4">
        <p className="text-xs text-violet-400 font-medium mb-1 uppercase tracking-wider">
          Story Setup
        </p>
        <p className="text-sm text-lavender leading-relaxed">{round?.prompt.text}</p>
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-bold">Vote for your favorite!</h2>
        <CountdownRing seconds={seconds} total={VOTING_TIME} size={48} />
      </div>

      <div className="space-y-3">
        {submissions.map((sub, i) => {
          const isOwn = sub.playerId === playerId;
          const isSelected = selectedId === sub.playerId;

          return (
            <motion.div
              key={sub.playerId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <button
                disabled={hasVoted || isOwn}
                onClick={() => handleVote(sub.playerId)}
                className={clsx(
                  "w-full text-left rounded-[var(--radius-card)] border p-4 transition-all duration-200",
                  isSelected
                    ? "border-pink-500 bg-pink-500/10 shadow-[0_0_20px_rgba(236,72,153,0.15)]"
                    : isOwn
                      ? "border-slate-soft/30 bg-charcoal/50 opacity-50 cursor-not-allowed"
                      : hasVoted
                        ? "border-slate-soft/30 bg-charcoal cursor-default"
                        : "border-slate-soft bg-charcoal hover:border-pink-500/40 hover:bg-slate-soft/30 cursor-pointer",
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <p className="text-xs text-lavender mb-1">Twist #{i + 1}</p>
                    <p className="leading-relaxed">{sub.text}</p>
                    {isOwn && <p className="text-xs text-lavender mt-1">(Your twist)</p>}
                  </div>
                  {!isOwn && !hasVoted && (
                    <ThumbsUp className="size-5 text-lavender shrink-0 mt-1" />
                  )}
                  {isSelected && (
                    <ThumbsUp className="size-5 text-pink-500 shrink-0 mt-1" />
                  )}
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {hasVoted && (
        <p className="text-center text-emerald-500 text-sm font-medium">
          Vote submitted! Waiting for others...
        </p>
      )}
    </div>
  );
}

export default VotingPhase;

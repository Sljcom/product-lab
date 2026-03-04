import { motion } from "framer-motion";
import { Trophy, Zap, Target, Clock, Share2, RotateCcw } from "lucide-react";
import type { RaceResult } from "@/types/race";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import RaceFinishIllustration from "@/components/illustrations/RaceFinishIllustration";
import { formatWpm, formatAccuracy, formatTime, getOrdinal } from "@/lib/utils";

interface RaceResultsProps {
  results: RaceResult[];
  localResult: RaceResult | null;
  onRematch: () => void;
  onNewRace: () => void;
}

function RaceResults({ results, localResult, onRematch, onNewRace }: RaceResultsProps) {
  const sortedResults = [...results].sort((a, b) => a.rank - b.rank);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-2xl space-y-6"
    >
      {/* Hero result for local player */}
      {localResult && (
        <Card className="relative overflow-hidden text-center">
          {localResult.rank === 1 && (
            <RaceFinishIllustration className="mx-auto mb-2 h-24" />
          )}

          <div className="mb-1 text-brand-text-secondary">
            {localResult.rank === 1 ? "You won!" : `You placed ${getOrdinal(localResult.rank)}`}
          </div>

          <motion.div
            className="font-heading text-6xl font-bold text-brand-accent animate-count-up"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            {formatWpm(localResult.wpm)}
          </motion.div>
          <div className="text-lg text-brand-text-secondary">WPM</div>

          <div className="mt-4 flex justify-center gap-8 text-sm">
            <div className="flex items-center gap-1.5 text-brand-text-secondary">
              <Target className="size-4 text-brand-success" />
              <span>{formatAccuracy(localResult.accuracy)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-brand-text-secondary">
              <Clock className="size-4 text-brand-warning" />
              <span>{formatTime(localResult.timeSeconds)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-brand-text-secondary">
              <Trophy className="size-4 text-brand-accent" />
              <span>{getOrdinal(localResult.rank)}</span>
            </div>
          </div>
        </Card>
      )}

      {/* All results */}
      <Card>
        <h3 className="mb-4 font-heading text-lg font-semibold text-brand-text">
          Race Results
        </h3>
        <div className="space-y-2">
          {sortedResults.map((result) => {
            const isLocal = result.displayName === (localResult?.displayName ?? "");
            return (
              <div
                key={result.id}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 ${
                  isLocal ? "bg-brand-accent-muted" : "bg-brand-elevated/50"
                }`}
              >
                <span className={`w-8 font-heading text-lg font-bold ${
                  result.rank === 1 ? "text-brand-warning" : "text-brand-text-muted"
                }`}>
                  {result.rank}
                </span>
                <span className={`flex-1 font-medium ${
                  isLocal ? "text-brand-accent" : "text-brand-text"
                }`}>
                  {result.displayName}
                  {isLocal && " (you)"}
                </span>
                <div className="flex items-center gap-1 font-mono text-sm">
                  <Zap className="size-3.5 text-brand-accent" />
                  <span className="text-brand-text">{formatWpm(result.wpm)}</span>
                </div>
                <span className="text-xs text-brand-text-muted">
                  {formatAccuracy(result.accuracy)}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Actions */}
      <div className="flex justify-center gap-3">
        <Button variant="secondary" onClick={onRematch}>
          <RotateCcw className="size-4" />
          Rematch
        </Button>
        <Button variant="primary" onClick={onNewRace}>
          <Zap className="size-4" />
          New Race
        </Button>
        <Button variant="ghost" onClick={() => {
          const text = localResult
            ? `I just typed ${formatWpm(localResult.wpm)} WPM on TypeTown! Can you beat me?`
            : "Check out TypeTown!";
          navigator.clipboard.writeText(text).catch(() => {});
        }}>
          <Share2 className="size-4" />
          Share
        </Button>
      </div>
    </motion.div>
  );
}

export default RaceResults;

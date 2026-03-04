import { motion } from "framer-motion";
import { Trophy, Zap, Target } from "lucide-react";
import Card from "@/components/ui/Card";

const DEMO_LEADERBOARD = [
  { rank: 1, name: "TypeMaster99", wpm: 142, accuracy: 98.5 },
  { rank: 2, name: "SwiftKeys", wpm: 135, accuracy: 97.2 },
  { rank: 3, name: "QuickFingers", wpm: 128, accuracy: 99.1 },
  { rank: 4, name: "WordNinja", wpm: 121, accuracy: 96.8 },
  { rank: 5, name: "SpeedDemon", wpm: 118, accuracy: 95.4 },
  { rank: 6, name: "FlashTyper", wpm: 115, accuracy: 97.9 },
  { rank: 7, name: "RapidRacer", wpm: 112, accuracy: 94.6 },
  { rank: 8, name: "KeyStroke", wpm: 108, accuracy: 98.3 },
  { rank: 9, name: "TurboType", wpm: 105, accuracy: 96.1 },
  { rank: 10, name: "BlazingKeys", wpm: 102, accuracy: 97.7 },
];

function LeaderboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl px-4 py-8"
    >
      <div className="mb-8 text-center">
        <Trophy className="mx-auto mb-3 size-10 text-brand-warning" />
        <h1 className="font-heading text-3xl font-bold text-brand-text">
          Leaderboard
        </h1>
        <p className="mt-2 text-brand-text-secondary">
          Top typists of all time
        </p>
      </div>

      <Card>
        {/* Header */}
        <div className="mb-2 flex items-center gap-3 border-b border-brand-border px-3 pb-3 text-xs font-medium uppercase tracking-wider text-brand-text-muted">
          <span className="w-10">Rank</span>
          <span className="flex-1">Player</span>
          <span className="w-20 text-right">WPM</span>
          <span className="w-20 text-right">Accuracy</span>
        </div>

        {/* Rows */}
        <div className="space-y-1">
          {DEMO_LEADERBOARD.map((entry) => (
            <div
              key={entry.rank}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-elevated/50"
            >
              <span className={`w-10 font-heading text-lg font-bold ${
                entry.rank <= 3 ? "text-brand-warning" : "text-brand-text-muted"
              }`}>
                {entry.rank}
              </span>
              <span className="flex-1 font-medium text-brand-text">
                {entry.name}
              </span>
              <span className="flex w-20 items-center justify-end gap-1 font-mono text-sm">
                <Zap className="size-3.5 text-brand-accent" />
                <span className="text-brand-text">{entry.wpm}</span>
              </span>
              <span className="flex w-20 items-center justify-end gap-1 text-sm">
                <Target className="size-3.5 text-brand-success" />
                <span className="text-brand-text-secondary">{entry.accuracy}%</span>
              </span>
            </div>
          ))}
        </div>
      </Card>

      <p className="mt-4 text-center text-sm text-brand-text-muted">
        Create an account and race to appear on the leaderboard
      </p>
    </motion.div>
  );
}

export default LeaderboardPage;

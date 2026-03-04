import { motion } from "framer-motion";
import { Trophy, CalendarDays } from "lucide-react";
import { getDailyNumber, getDailySeed } from "@/lib/seedrandom.ts";
import { formatScore, formatAccuracy } from "@/lib/utils.ts";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/lib/constants.ts";

// Mock leaderboard data — in production this would come from Supabase
const MOCK_ENTRIES = [
  { rank: 1, name: "rhythmqueen", score: 18420, accuracy: 97.2, combo: 89, difficulty: "hard" },
  { rank: 2, name: "beatmaster_k", score: 17890, accuracy: 95.8, combo: 82, difficulty: "hard" },
  { rank: 3, name: "polyrhythm99", score: 16340, accuracy: 93.1, combo: 76, difficulty: "hard" },
  { rank: 4, name: "tapfrenzy", score: 15200, accuracy: 91.4, combo: 71, difficulty: "hard" },
  { rank: 5, name: "notemancer", score: 14580, accuracy: 89.7, combo: 64, difficulty: "medium" },
  { rank: 6, name: "clickclack", score: 13920, accuracy: 88.3, combo: 59, difficulty: "medium" },
  { rank: 7, name: "beatsurfer", score: 12100, accuracy: 85.6, combo: 52, difficulty: "medium" },
  { rank: 8, name: "groovepilot", score: 11400, accuracy: 83.2, combo: 47, difficulty: "medium" },
  { rank: 9, name: "syncdrop", score: 10800, accuracy: 81.9, combo: 43, difficulty: "easy" },
  { rank: 10, name: "taptaptap", score: 9200, accuracy: 78.5, combo: 38, difficulty: "easy" },
];

export function Leaderboard() {
  const navigate = useNavigate();
  const dailyNumber = getDailyNumber();
  const dailySeed = getDailySeed();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center gap-2 font-heading text-3xl font-bold">
            <Trophy className="size-8 text-solar-flare" />
            Leaderboard
          </h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-text-secondary">
            <CalendarDays className="size-4" />
            Daily Challenge #{dailyNumber} — Seed #{dailySeed}
          </p>
        </div>
        <button
          onClick={() => navigate(ROUTES.playWithSeed(dailySeed))}
          className="rounded-lg bg-cyan-beat px-4 py-2 font-heading text-sm font-bold text-void transition-transform hover:scale-105"
        >
          Play Daily
        </button>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-border">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-surface text-left text-xs uppercase tracking-wider text-text-muted">
              <th className="px-4 py-3 w-16">Rank</th>
              <th className="px-4 py-3">Player</th>
              <th className="px-4 py-3 text-right">Score</th>
              <th className="px-4 py-3 text-right hidden sm:table-cell">Accuracy</th>
              <th className="px-4 py-3 text-right hidden md:table-cell">Combo</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_ENTRIES.map((entry, i) => (
              <motion.tr
                key={entry.rank}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-border/50 last:border-0 hover:bg-surface-light transition-colors"
              >
                <td className="px-4 py-3">
                  <span className={
                    entry.rank === 1 ? "font-bold text-solar-flare" :
                    entry.rank === 2 ? "font-bold text-text-secondary" :
                    entry.rank === 3 ? "font-bold text-solar-flare/60" :
                    "text-text-muted"
                  }>
                    #{entry.rank}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-sm text-text-primary">
                  {entry.name}
                </td>
                <td className="px-4 py-3 text-right font-mono text-sm text-text-primary">
                  {formatScore(entry.score)}
                </td>
                <td className="px-4 py-3 text-right font-mono text-sm text-text-secondary hidden sm:table-cell">
                  {formatAccuracy(entry.accuracy)}
                </td>
                <td className="px-4 py-3 text-right font-mono text-sm text-text-secondary hidden md:table-cell">
                  {entry.combo}x
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-center text-xs text-text-muted">
        Leaderboard data is demo only. Connect Supabase for live rankings.
      </p>
    </div>
  );
}

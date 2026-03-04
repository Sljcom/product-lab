import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

export function Leaderboard() {
  return (
    <motion.div
      className="mx-auto max-w-3xl px-4 py-12"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="font-heading text-3xl font-bold text-parchment">Leaderboard</h1>
      <p className="mt-2 text-sm text-smoke">
        Daily challenge rankings — compete with other forgers worldwide.
      </p>

      <div className="mt-12 flex flex-col items-center gap-4 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-molten/10">
          <Trophy className="size-8 text-molten" />
        </div>
        <h2 className="font-heading text-xl font-semibold text-parchment">Coming Soon</h2>
        <p className="max-w-sm text-sm text-smoke">
          Leaderboards will be available once cloud saves and daily challenges are live.
          Play the game to build up your skills!
        </p>
      </div>
    </motion.div>
  );
}

import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { DEMO_TEXTS } from '@/lib/constants';
import { CategoryBadge } from '@/components/ui/Badge';
import { RankBadge } from '@/components/ui/Badge';
import { formatDate, getTodayUTC } from '@/lib/dates';
import { SkeletonLeaderboardRow } from '@/components/ui/Skeleton';

const demoLeaderboard = [
  { rank: 1, username: 'spectral_keys', wpm: 142, accuracy: 98.2 },
  { rank: 2, username: 'velocity_typist', wpm: 138, accuracy: 97.5 },
  { rank: 3, username: 'nitro_fingers', wpm: 131, accuracy: 99.1 },
  { rank: 4, username: 'swift_press', wpm: 127, accuracy: 96.8 },
  { rank: 5, username: 'keymaster99', wpm: 124, accuracy: 98.0 },
  { rank: 6, username: 'ravi_k', wpm: 118, accuracy: 97.2 },
  { rank: 7, username: 'quiet_keys', wpm: 112, accuracy: 99.5 },
  { rank: 8, username: 'daily_racer', wpm: 108, accuracy: 95.3 },
  { rank: 9, username: 'chloe_p', wpm: 95, accuracy: 96.1 },
  { rank: 10, username: 'destiny_b', wpm: 104, accuracy: 98.7 },
];

export function LeaderboardPage() {
  const today = getTodayUTC();
  const text = DEMO_TEXTS[0]!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-6"
    >
      <div>
        <h1 className="font-heading font-bold text-2xl text-cloud">Leaderboard</h1>
        <p className="text-sm text-fog font-sans mt-1">{formatDate(today)}</p>
      </div>

      {/* Today's text info */}
      <div className="bg-slate-deep border border-mist rounded-card p-4 flex items-center gap-3">
        <Trophy size={20} className="text-race-gold shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-heading font-semibold text-cloud truncate">{text.title}</p>
          {text.author && <p className="text-xs text-fog font-sans truncate">by {text.author}</p>}
        </div>
        <CategoryBadge category={text.category} />
      </div>

      {/* Leaderboard table */}
      <div className="bg-slate-deep border border-mist rounded-card overflow-hidden">
        <div className="grid grid-cols-[2rem_1fr_5rem_4rem] gap-4 px-5 py-3 border-b border-mist">
          <span className="text-xs font-heading text-fog uppercase tracking-wider">#</span>
          <span className="text-xs font-heading text-fog uppercase tracking-wider">Racer</span>
          <span className="text-xs font-heading text-fog uppercase tracking-wider text-right">WPM</span>
          <span className="text-xs font-heading text-fog uppercase tracking-wider text-right">Acc.</span>
        </div>

        {demoLeaderboard.map((entry, i) => (
          <motion.div
            key={entry.rank}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className="grid grid-cols-[2rem_1fr_5rem_4rem] gap-4 px-5 py-3.5 border-b border-mist/50 last:border-0 hover:bg-slate/40 transition-colors"
          >
            <RankBadge rank={entry.rank} />
            <span className="text-sm font-sans text-cloud truncate">{entry.username}</span>
            <span className="text-sm font-heading font-bold text-race-gold text-right tabular-nums">
              {entry.wpm}
            </span>
            <span className="text-sm font-sans text-fog text-right tabular-nums">
              {entry.accuracy}%
            </span>
          </motion.div>
        ))}
      </div>

      {/* Skeleton placeholders showing more entries are loading */}
      <div className="space-y-1">
        {[1, 2, 3].map((i) => <SkeletonLeaderboardRow key={i} />)}
      </div>

      <p className="text-center text-xs text-fog font-sans">
        1,432 racers today — race to see your rank
      </p>
    </motion.div>
  );
}

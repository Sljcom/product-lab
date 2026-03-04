import { motion } from 'framer-motion';
import { Share2, RotateCcw, Zap, Target, Trophy } from 'lucide-react';
import { WPMCounter } from '@/features/race/WPMCounter';
import { CategoryBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useUserStore } from '@/stores/userStore';
import { useRaceStore } from '@/stores/raceStore';
import { rankSuffix } from '@/lib/dates';
import type { DailyText } from '@/types/race';

interface DailyResultProps {
  text: DailyText;
  onReset: () => void;
}

export function DailyResult({ text, onReset }: DailyResultProps) {
  const { finalWPM, finalAccuracy } = useRaceStore();
  const { username, streakCurrent } = useUserStore();

  // Demo rank — in production this comes from the leaderboard API
  const demoRank = Math.floor(Math.random() * 500) + 50;

  const handleShare = () => {
    const shareText = `I typed "${text.title}" at ${finalWPM} WPM on today's TypeRace.club daily challenge! #TypeRaceClub`;
    if (navigator.share) {
      navigator.share({ text: shareText, url: 'https://typerace.club/daily' }).catch(() => null);
    } else {
      navigator.clipboard.writeText(shareText).catch(() => null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="max-w-2xl mx-auto space-y-6"
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <CategoryBadge category={text.category} />
        <h2 className="font-heading font-bold text-xl text-cloud">{text.title}</h2>
        {text.author && <p className="text-sm text-fog">{text.author}</p>}
      </div>

      {/* Main WPM */}
      <div className="bg-slate-deep border border-mist rounded-card p-8 text-center">
        <motion.div
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
        >
          <WPMCounter final />
        </motion.div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-deep border border-mist rounded-card p-4 text-center"
        >
          <Target size={16} className="text-mint mx-auto mb-2" />
          <p className="text-xl font-heading font-bold text-mint">{finalAccuracy}%</p>
          <p className="text-xs text-fog font-heading uppercase tracking-wide mt-1">Accuracy</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-deep border border-mist rounded-card p-4 text-center"
        >
          <Trophy size={16} className="text-race-gold mx-auto mb-2" />
          <p className="text-xl font-heading font-bold text-race-gold">
            {rankSuffix(demoRank)}
          </p>
          <p className="text-xs text-fog font-heading uppercase tracking-wide mt-1">Today's Rank</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-slate-deep border border-mist rounded-card p-4 text-center"
        >
          <Zap size={16} className="text-race-gold mx-auto mb-2" />
          <p className="text-xl font-heading font-bold text-cloud">{streakCurrent || 1}</p>
          <p className="text-xs text-fog font-heading uppercase tracking-wide mt-1">Day Streak</p>
        </motion.div>
      </div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex gap-3"
      >
        <Button variant="outline" size="md" onClick={onReset} className="flex-1">
          <RotateCcw size={14} className="mr-2" />
          Try Again
        </Button>
        <Button variant="primary" size="md" onClick={handleShare} className="flex-1">
          <Share2 size={14} className="mr-2" />
          Share Result
        </Button>
      </motion.div>

      {!username && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-slate-deep border border-race-gold/20 rounded-card p-4 text-center"
        >
          <p className="text-sm text-fog font-sans mb-3">
            Sign up to save your streak and track your progress
          </p>
          <a
            href="/auth/signup"
            className="text-race-gold font-heading font-semibold text-sm hover:text-race-gold-bright transition-colors"
          >
            Create Free Account
          </a>
        </motion.div>
      )}
    </motion.div>
  );
}

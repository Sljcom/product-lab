import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Target, Clock } from 'lucide-react';
import { useRaceStore } from '@/stores/raceStore';
import { RaceText } from '@/features/race/RaceText';
import { TypingInput } from '@/features/race/TypingInput';
import { CategoryBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DailyResult } from './DailyResult';
import { DEMO_TEXTS } from '@/lib/constants';
import type { DailyText } from '@/types/race';

export function DailyRacePage() {
  const { status, setText, startRace, resetRace, liveWPM, finalAccuracy, text } = useRaceStore();

  // For demo: use first demo text
  const dailyText: DailyText = DEMO_TEXTS[0]!;

  useEffect(() => {
    if (status === 'idle' && !text) {
      setText(dailyText.content, dailyText.id);
    }
  }, [status, text, setText, dailyText]);

  const handleStart = useCallback(() => {
    startRace();
  }, [startRace]);

  const handleReset = useCallback(() => {
    resetRace();
    setTimeout(() => {
      setText(dailyText.content, dailyText.id);
    }, 0);
  }, [resetRace, setText, dailyText]);

  // Click anywhere on text to start
  const handleTextClick = useCallback(() => {
    if (status === 'idle') handleStart();
  }, [status, handleStart]);

  if (status === 'finished') {
    return <DailyResult text={dailyText} onReset={handleReset} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <CategoryBadge category={dailyText.category} />
          <h1 className="font-heading font-bold text-2xl text-cloud mt-2">
            {dailyText.title}
          </h1>
          {dailyText.author && (
            <p className="text-sm text-fog font-sans mt-0.5">by {dailyText.author}</p>
          )}
        </div>
        <div className="text-right">
          <p className="text-xs text-fog font-heading uppercase tracking-wide">Today's Challenge</p>
          <p className="text-sm font-heading font-semibold text-race-gold mt-0.5">
            Daily Race
          </p>
        </div>
      </div>

      {/* Stats bar (shown during race) */}
      <AnimatePresence>
        {status === 'active' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="grid grid-cols-3 gap-4"
          >
            <div className="bg-slate-deep border border-mist rounded-card p-3 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Zap size={12} className="text-race-gold" />
                <span className="text-xs font-heading text-fog uppercase tracking-wide">WPM</span>
              </div>
              <p className="text-2xl font-heading font-bold text-race-gold tabular-nums">{liveWPM}</p>
            </div>
            <div className="bg-slate-deep border border-mist rounded-card p-3 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Target size={12} className="text-mint" />
                <span className="text-xs font-heading text-fog uppercase tracking-wide">Accuracy</span>
              </div>
              <p className="text-2xl font-heading font-bold text-mint tabular-nums">{finalAccuracy || 100}%</p>
            </div>
            <div className="bg-slate-deep border border-mist rounded-card p-3 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Clock size={12} className="text-fog" />
                <span className="text-xs font-heading text-fog uppercase tracking-wide">Progress</span>
              </div>
              <p className="text-2xl font-heading font-bold text-cloud tabular-nums">
                {text ? Math.round((useRaceStore.getState().charIndex / text.length) * 100) : 0}%
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Race Text */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleTextClick}
        onKeyDown={(e) => e.key === 'Enter' && handleTextClick()}
        className="relative cursor-text"
      >
        <RaceText />
        <TypingInput />

        {/* Start overlay */}
        <AnimatePresence>
          {status === 'idle' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-ink/60 rounded-card"
            >
              <div className="text-center space-y-3">
                <p className="text-fog text-sm font-sans">Click to start or press any key</p>
                <Button onClick={handleStart} size="lg">
                  Start Race
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hint */}
      {status === 'idle' && (
        <p className="text-center text-xs text-fog font-sans">
          Press <kbd className="bg-slate border border-mist rounded px-1.5 py-0.5 text-cloud">Enter</kbd> or click the text to begin
        </p>
      )}
    </motion.div>
  );
}

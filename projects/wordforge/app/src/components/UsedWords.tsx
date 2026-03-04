import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Flame } from 'lucide-react'
import type { SubmittedWord } from '@/types/game'

interface UsedWordsProps {
  words: SubmittedWord[]
}

export function UsedWords({ words }: UsedWordsProps) {
  if (words.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-4 text-stone-400 text-sm select-none">
        <span style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Words you forge appear here
        </span>
      </div>
    )
  }

  return (
    <div
      className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-1"
      aria-label="Submitted words"
      aria-live="polite"
    >
      <AnimatePresence initial={false}>
        {[...words].reverse().map(w => (
          <motion.div
            key={w.word}
            initial={{ opacity: 0, x: -16, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white border border-[#E7E5E4]"
          >
            <div className="flex items-center gap-2">
              {w.isCombo ? (
                <Flame size={14} color="#F59E0B" aria-label="Combo word" />
              ) : (
                <CheckCircle2 size={14} color="#10B981" aria-label="Valid word" />
              )}
              <span
                className="font-mono text-sm font-semibold text-ink tracking-wider"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: '#1C1917' }}
              >
                {w.word}
              </span>
            </div>
            <span
              className="text-xs font-bold tabular-nums"
              style={{
                color: w.isCombo ? '#D97706' : '#78716C',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              +{w.score}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

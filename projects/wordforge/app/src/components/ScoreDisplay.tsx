import { motion, AnimatePresence } from 'framer-motion'
import { Flame } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface ScoreDisplayProps {
  score: number
  isCombo: boolean
}

// Animated count-up hook
function useCountUp(target: number, duration = 400): number {
  const [displayed, setDisplayed] = useState(target)
  const prev = useRef(target)

  useEffect(() => {
    const from = prev.current
    prev.current = target
    if (from === target) return

    const start = performance.now()
    const diff = target - from

    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayed(Math.round(from + diff * eased))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [target, duration])

  return displayed
}

export function ScoreDisplay({ score, isCombo }: ScoreDisplayProps) {
  const displayScore = useCountUp(score)

  return (
    <div className="flex flex-col items-center">
      <span
        className="text-xs font-semibold uppercase tracking-widest"
        style={{ color: '#78716C', fontFamily: "'DM Sans', sans-serif" }}
      >
        Score
      </span>

      <div className="flex items-center gap-2">
        <motion.span
          key={score}
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="font-mono font-black tabular-nums leading-none"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 48,
            color: '#1C1917',
          }}
          aria-live="polite"
          aria-label={`Score: ${score}`}
        >
          {displayScore.toLocaleString()}
        </motion.span>
      </div>

      <AnimatePresence>
        {isCombo && (
          <motion.div
            key="combo"
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="flex items-center gap-1 px-2 py-0.5 rounded-full"
            style={{ backgroundColor: '#FEF3C7' }}
          >
            <Flame size={12} color="#F59E0B" />
            <span
              className="text-xs font-bold"
              style={{ color: '#D97706', fontFamily: "'DM Sans', sans-serif" }}
            >
              COMBO ×1.5
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

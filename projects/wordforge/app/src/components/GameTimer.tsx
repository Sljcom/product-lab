import { motion, useAnimation } from 'framer-motion'
import { useEffect } from 'react'
import { Timer } from 'lucide-react'
import clsx from 'clsx'

interface GameTimerProps {
  seconds: number
  totalSeconds?: number
}

export function GameTimer({ seconds, totalSeconds = 90 }: GameTimerProps) {
  const controls = useAnimation()
  const pct = seconds / totalSeconds

  // Pulse urgency when below 15s
  useEffect(() => {
    if (seconds <= 15 && seconds > 0) {
      void controls.start({
        scale: [1, 1.06, 1],
        transition: { duration: 0.5, repeat: Infinity, ease: 'easeInOut' },
      })
    } else {
      void controls.stop()
      void controls.set({ scale: 1 })
    }
  }, [seconds, controls])

  const timerColor =
    seconds > 60 ? '#F59E0B' :
    seconds > 15 ? '#D97706' :
    '#EA580C'

  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  const display = `${mins}:${secs.toString().padStart(2, '0')}`

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-1.5">
        <Timer size={16} color={timerColor} aria-hidden />
        <motion.span
          animate={controls}
          className="font-mono font-bold text-3xl tabular-nums"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: timerColor,
            transition: 'color 0.5s',
          }}
          aria-live="polite"
          aria-label={`${seconds} seconds remaining`}
        >
          {display}
        </motion.span>
      </div>

      {/* Progress bar */}
      <div
        className="w-full h-1.5 rounded-full bg-stone-200 overflow-hidden"
        role="progressbar"
        aria-valuenow={seconds}
        aria-valuemin={0}
        aria-valuemax={totalSeconds}
      >
        <motion.div
          className={clsx('h-full rounded-full transition-colors duration-500')}
          style={{
            backgroundColor: timerColor,
            transformOrigin: 'left',
          }}
          animate={{ scaleX: pct }}
          initial={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: 'linear' }}
        />
      </div>
    </div>
  )
}

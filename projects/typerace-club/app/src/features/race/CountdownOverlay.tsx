import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface CountdownOverlayProps {
  onComplete: () => void
}

export function CountdownOverlay({ onComplete }: CountdownOverlayProps) {
  const [count, setCount] = useState(3)

  useEffect(() => {
    if (count === 0) {
      onComplete()
      return
    }
    const timer = setTimeout(() => setCount(count - 1), 1000)
    return () => clearTimeout(timer)
  }, [count, onComplete])

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-[var(--color-ink)]/80 backdrop-blur-sm">
      <AnimatePresence mode="wait">
        <motion.div
          key={count}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="flex flex-col items-center gap-2"
        >
          {count > 0 ? (
            <span className="font-heading text-8xl font-bold text-[var(--color-race-gold)]">{count}</span>
          ) : (
            <span className="font-heading text-5xl font-bold text-[var(--color-mint)]">GO!</span>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

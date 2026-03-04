import { motion } from 'framer-motion'
import clsx from 'clsx'

interface LetterTileProps {
  id: string
  letter: string
  state: 'default' | 'selected' | 'used'
  position?: number // for stagger animation
  onClick?: (id: string) => void
}

export function LetterTile({ id, letter, state, position = 0, onClick }: LetterTileProps) {
  const isInteractive = state !== 'used' && !!onClick

  return (
    <motion.button
      key={id}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: position * 0.04, type: 'spring', stiffness: 300, damping: 20 }}
      whileTap={isInteractive ? { scale: 0.92 } : undefined}
      onClick={() => onClick?.(id)}
      disabled={!isInteractive}
      aria-label={`Letter ${letter}${state === 'used' ? ' (used)' : state === 'selected' ? ' (selected)' : ''}`}
      className={clsx(
        'relative flex items-center justify-center',
        'w-full aspect-square rounded-lg',
        'font-mono text-xl font-bold select-none',
        'transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
        {
          // Default state
          'bg-white border-2 border-[#E7E5E4] text-[#1C1917] shadow-sm hover:bg-amber-50 hover:border-amber-300 hover:scale-105 cursor-pointer focus-visible:ring-amber-400':
            state === 'default',
          // Selected state
          'bg-amber-100 border-2 border-amber-400 text-amber-800 shadow-md cursor-pointer focus-visible:ring-amber-500':
            state === 'selected',
          // Used state
          'bg-stone-100 border-2 border-stone-200 text-stone-400 cursor-not-allowed opacity-60':
            state === 'used',
        }
      )}
      style={{
        fontFamily: "'JetBrains Mono', 'Courier New', monospace",
      }}
    >
      {letter}
      {state === 'selected' && (
        <motion.span
          layoutId={`selected-${id}`}
          className="absolute inset-0 rounded-md bg-amber-400/10"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}
    </motion.button>
  )
}

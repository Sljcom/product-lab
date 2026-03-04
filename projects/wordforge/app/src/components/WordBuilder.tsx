import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import clsx from 'clsx'
import type { LetterTile } from '@/types/game'

interface WordBuilderProps {
  selectedIds: string[]
  tiles: LetterTile[]
  onClear: () => void
  onSubmit: () => void
  flashState: 'idle' | 'valid' | 'invalid'
}

export function WordBuilder({
  selectedIds,
  tiles,
  onClear,
  onSubmit,
  flashState,
}: WordBuilderProps) {
  const word = selectedIds
    .map(id => tiles.find(t => t.id === id)?.letter ?? '')
    .join('')

  const canSubmit = word.length >= 3

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      {/* Current word display */}
      <motion.div
        animate={
          flashState === 'invalid'
            ? { x: [-4, 4, -4, 4, 0] }
            : flashState === 'valid'
            ? { scale: [1, 1.04, 1] }
            : {}
        }
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={clsx(
          'min-h-14 w-full flex items-center justify-center rounded-xl',
          'border-2 transition-colors duration-200',
          'px-4',
          {
            'bg-white border-[#E7E5E4]': flashState === 'idle',
            'bg-emerald-50 border-emerald-400': flashState === 'valid',
            'bg-red-50 border-red-400': flashState === 'invalid',
          }
        )}
      >
        <AnimatePresence mode="popLayout">
          {word.length === 0 ? (
            <motion.span
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-stone-400 text-sm font-body select-none"
            >
              Select letters to form a word
            </motion.span>
          ) : (
            word.split('').map((letter, i) => (
              <motion.span
                key={`${i}-${letter}`}
                initial={{ opacity: 0, y: -8, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: i * 0.03, type: 'spring', stiffness: 400, damping: 25 }}
                className="font-mono text-2xl font-bold text-ink tracking-widest"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {letter}
              </motion.span>
            ))
          )}
        </AnimatePresence>
      </motion.div>

      {/* Action buttons */}
      <div className="flex gap-2 w-full">
        <button
          onClick={onClear}
          disabled={word.length === 0}
          aria-label="Clear word"
          className={clsx(
            'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold',
            'border transition-all duration-150',
            word.length > 0
              ? 'border-stone-300 text-stone-600 hover:bg-stone-100 hover:border-stone-400 cursor-pointer'
              : 'border-stone-200 text-stone-300 cursor-not-allowed'
          )}
        >
          <X size={14} />
          Clear
        </button>

        <button
          onClick={onSubmit}
          disabled={!canSubmit}
          aria-label={canSubmit ? `Submit word "${word}"` : 'Select at least 3 letters'}
          className={clsx(
            'flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-150',
            canSubmit
              ? 'bg-forge-amber text-white hover:bg-forge-amber-deep shadow-sm hover:shadow-md cursor-pointer active:scale-98'
              : 'bg-stone-100 text-stone-400 cursor-not-allowed'
          )}
          style={{
            backgroundColor: canSubmit ? '#F59E0B' : undefined,
          }}
        >
          Submit {word.length > 0 && `"${word}"`}
        </button>
      </div>
    </div>
  )
}

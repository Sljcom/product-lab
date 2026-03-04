import { motion } from 'framer-motion'
import { Logo } from '@/components/Logo'
import { ChevronRight, Info, Trophy } from 'lucide-react'
import { useState } from 'react'

interface HomeScreenProps {
  puzzleNumber: number
  onStart: () => void
  onShowLeaderboard: () => void
}

function HowToPlayModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(28, 25, 23, 0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6"
        onClick={e => e.stopPropagation()}
      >
        <h2
          className="text-xl font-bold mb-4"
          style={{ fontFamily: "'Playfair Display', serif", color: '#1C1917' }}
        >
          How to Play
        </h2>

        <div className="flex flex-col gap-4">
          {[
            {
              step: '1',
              title: 'Tap letters to build words',
              desc: 'Select any 3+ letters from the forge grid. Tap a selected letter to deselect it and everything after.',
            },
            {
              step: '2',
              title: 'Submit before time runs out',
              desc: 'You have 90 seconds. Submit as many valid English words as you can.',
            },
            {
              step: '3',
              title: 'Earn combo bonuses',
              desc: 'If your new word shares a letter with your last word, you get a 1.5× combo multiplier!',
            },
            {
              step: '4',
              title: 'Longer words = more points',
              desc: '3 letters = 100pts, 4 = 200, 5 = 400, 6 = 800, 7+ = 1600. Plus combo bonus!',
            },
          ].map(item => (
            <div key={item.step} className="flex gap-3">
              <div
                className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold text-white"
                style={{ backgroundColor: '#F59E0B' }}
              >
                {item.step}
              </div>
              <div>
                <p
                  className="text-sm font-semibold text-ink mb-0.5"
                  style={{ color: '#1C1917', fontFamily: "'DM Sans', sans-serif" }}
                >
                  {item.title}
                </p>
                <p
                  className="text-xs"
                  style={{ color: '#78716C', fontFamily: "'DM Sans', sans-serif" }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ backgroundColor: '#F59E0B', fontFamily: "'DM Sans', sans-serif" }}
        >
          Got it!
        </button>
      </motion.div>
    </motion.div>
  )
}

export function HomeScreen({ puzzleNumber, onStart, onShowLeaderboard }: HomeScreenProps) {
  const [showHow, setShowHow] = useState(false)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-12">
      {/* Decorative background */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden
      >
        {/* Forge glow */}
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: '#F59E0B' }}
        />
        {/* Scattered letter tiles decoration */}
        {['W', 'O', 'R', 'D', 'F'].map((l, i) => (
          <motion.div
            key={l}
            animate={{ y: [0, -8, 0], rotate: [0, 3, -3, 0] }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.4,
            }}
            className="absolute font-mono font-bold text-stone-200 select-none"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 48 + i * 8,
              top: `${10 + i * 15}%`,
              left: i % 2 === 0 ? `${5 + i * 3}%` : undefined,
              right: i % 2 !== 0 ? `${5 + i * 3}%` : undefined,
            }}
          >
            {l}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-sm w-full">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Logo size="lg" />
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <p
            className="text-base"
            style={{ color: '#44403C', fontFamily: "'DM Sans', sans-serif" }}
          >
            The daily word-building challenge.
          </p>
          <p
            className="text-sm mt-1"
            style={{ color: '#78716C', fontFamily: "'DM Sans', sans-serif" }}
          >
            Puzzle #{puzzleNumber} — Build as many words as you can in 90 seconds.
          </p>
        </motion.div>

        {/* Score preview / example */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full rounded-2xl border border-[#E7E5E4] bg-white p-4 shadow-sm"
        >
          <div className="grid grid-cols-3 gap-2 mb-3">
            {['F', 'O', 'R', 'G', 'E', 'S'].map((l, i) => (
              <div
                key={i}
                className="aspect-square flex items-center justify-center rounded-lg bg-amber-50 border-2 border-amber-200 font-mono font-bold text-amber-800"
                style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18 }}
              >
                {l}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5 flex-wrap">
              {['FORGE', 'ORE', 'GOES'].map(w => (
                <span
                  key={w}
                  className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200"
                >
                  {w}
                </span>
              ))}
            </div>
            <span
              className="text-sm font-bold tabular-nums"
              style={{ color: '#F59E0B', fontFamily: "'DM Sans', sans-serif" }}
            >
              1,100 pts
            </span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="w-full flex flex-col gap-3"
        >
          <button
            onClick={onStart}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-white font-semibold text-base shadow-md transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
            style={{
              backgroundColor: '#F59E0B',
              fontFamily: "'DM Sans', sans-serif",
              background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            }}
          >
            Play Today's Puzzle
            <ChevronRight size={18} />
          </button>

          <div className="flex gap-3">
            <button
              onClick={() => setShowHow(true)}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-[#E7E5E4] bg-white text-sm font-semibold transition-all hover:bg-stone-50 hover:border-stone-300"
              style={{ color: '#44403C', fontFamily: "'DM Sans', sans-serif" }}
            >
              <Info size={16} />
              How to Play
            </button>

            <button
              onClick={onShowLeaderboard}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-[#E7E5E4] bg-white text-sm font-semibold transition-all hover:bg-stone-50 hover:border-stone-300"
              style={{ color: '#44403C', fontFamily: "'DM Sans', sans-serif" }}
            >
              <Trophy size={16} />
              Leaderboard
            </button>
          </div>
        </motion.div>
      </div>

      {/* How to play modal */}
      {showHow && <HowToPlayModal onClose={() => setShowHow(false)} />}
    </div>
  )
}

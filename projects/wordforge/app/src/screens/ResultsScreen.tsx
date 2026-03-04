import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState, useCallback, useRef } from 'react'
import { Share2, Trophy, RotateCcw } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { useGameStore } from '@/stores/gameStore'
import { submitScore, fetchLeaderboard } from '@/lib/leaderboard'
import type { LeaderboardEntry } from '@/types/game'
import { isSupabaseEnabled } from '@/lib/supabase'

// Count-up animation hook
function useCountUp(target: number, duration = 1500): number {
  const [displayed, setDisplayed] = useState(0)
  const ran = useRef(false)

  useEffect(() => {
    if (ran.current) return
    ran.current = true
    const start = performance.now()
    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayed(Math.round(target * eased))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [target, duration])

  return displayed
}

// SVG illustration for game complete
function GameCompleteIllustration() {
  return (
    <svg width="120" height="80" viewBox="0 0 120 80" fill="none" aria-hidden="true">
      {/* Letter tiles spelling GREAT */}
      {['G', 'R', 'E', 'A', 'T'].map((l, i) => (
        <g key={l} transform={`translate(${i * 24}, 10)`}>
          <rect x="0" y="0" width="22" height="26" rx="4" fill={i % 2 === 0 ? '#FEF3C7' : '#FFFBEB'} stroke="#F59E0B" strokeWidth="1.5" />
          <text x="11" y="18" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="14" fontWeight="bold" fill="#92400E">{l}</text>
        </g>
      ))}
      {/* Sparkles */}
      <circle cx="8" cy="8" r="2.5" fill="#F59E0B" opacity="0.8" />
      <circle cx="112" cy="6" r="2" fill="#F59E0B" opacity="0.6" />
      <circle cx="60" cy="3" r="1.5" fill="#D97706" opacity="0.7" />
      <line x1="8" y1="4" x2="8" y2="0" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="5" y1="7" x2="1" y2="7" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="11" y1="7" x2="15" y2="7" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="8" y1="12" x2="8" y2="16" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
      {/* Score bar */}
      <rect x="10" y="48" width="100" height="12" rx="6" fill="#E7E5E4" />
      <motion.rect
        x="10" y="48" width="0" height="12" rx="6" fill="#F59E0B"
        animate={{ width: 100 }}
        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
      />
    </svg>
  )
}

function ShareText(score: number, wordCount: number, puzzleNumber: number, percentile: number | null): string {
  const pctLine = percentile !== null ? `\nBeaten ${percentile}% of players` : ''
  const bars = Math.min(Math.round(score / 500), 10)
  const visual = '█'.repeat(bars) + '░'.repeat(10 - bars)
  return `WordForge #${puzzleNumber}
Score: ${score.toLocaleString()} pts | ${wordCount} words
${visual}${pctLine}
Play at wordforge.app`
}

interface ResultsScreenProps {
  onRestart: () => void
}

export function ResultsScreen({ onRestart }: ResultsScreenProps) {
  const { totalScore, submittedWords, puzzleNumber, percentile, setPercentile } = useGameStore()
  const displayScore = useCountUp(totalScore)

  const [nickname, setNickname] = useState(() => localStorage.getItem('wf_nickname') ?? '')
  const [nickSubmitted, setNickSubmitted] = useState(false)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loadingBoard, setLoadingBoard] = useState(false)
  const [shareSuccess, setShareSuccess] = useState(false)

  const bestWord = submittedWords.reduce<{ word: string; score: number } | null>(
    (best, w) => (!best || w.score > best.score ? w : best),
    null
  )

  // Load leaderboard
  useEffect(() => {
    if (!isSupabaseEnabled) return
    setLoadingBoard(true)
    void fetchLeaderboard(puzzleNumber).then(entries => {
      setLeaderboard(entries)
      setLoadingBoard(false)
    })
  }, [puzzleNumber])

  const handleNicknameSubmit = useCallback(async () => {
    if (!nickname.trim() || nickSubmitted) return
    const name = nickname.trim().slice(0, 20)
    localStorage.setItem('wf_nickname', name)
    setNickSubmitted(true)

    const bestWordStr = bestWord?.word ?? ''
    const pct = await submitScore({
      nickname: name,
      score: totalScore,
      wordCount: submittedWords.length,
      bestWord: bestWordStr,
      puzzleNumber,
    })

    if (pct !== null) {
      setPercentile(pct)
      // Refresh leaderboard
      const entries = await fetchLeaderboard(puzzleNumber)
      setLeaderboard(entries)
    }
  }, [nickname, nickSubmitted, bestWord, totalScore, submittedWords.length, puzzleNumber, setPercentile])

  const handleShare = useCallback(async () => {
    const text = ShareText(totalScore, submittedWords.length, puzzleNumber, percentile)
    if (navigator.share) {
      try {
        await navigator.share({ text })
        return
      } catch { /* user cancelled */ }
    }
    await navigator.clipboard.writeText(text)
    setShareSuccess(true)
    setTimeout(() => setShareSuccess(false), 2000)
  }, [totalScore, submittedWords.length, puzzleNumber, percentile])

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-[#E7E5E4] bg-parchment">
        <Logo size="sm" />
        <button
          onClick={onRestart}
          className="flex items-center gap-1.5 text-sm font-semibold text-stone-500 hover:text-stone-700 transition-colors"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <RotateCcw size={14} />
          New Game
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 py-6 gap-6 max-w-md mx-auto w-full">
        {/* Illustration */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <GameCompleteIllustration />
        </motion.div>

        {/* Score display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-1"
            style={{ color: '#78716C', fontFamily: "'DM Sans', sans-serif" }}
          >
            Final Score
          </p>
          <motion.p
            className="font-mono font-black tabular-nums leading-none"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 64,
              color: '#1C1917',
            }}
          >
            {displayScore.toLocaleString()}
          </motion.p>
          <p
            className="text-sm mt-1"
            style={{ color: '#44403C', fontFamily: "'DM Sans', sans-serif" }}
          >
            {submittedWords.length} word{submittedWords.length !== 1 ? 's' : ''} forged
            {bestWord && ` · Best: ${bestWord.word} (+${bestWord.score})`}
          </p>
          {percentile !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full"
              style={{ backgroundColor: '#FEF3C7' }}
            >
              <Trophy size={14} color="#D97706" />
              <span
                className="text-sm font-bold"
                style={{ color: '#92400E', fontFamily: "'DM Sans', sans-serif" }}
              >
                You beat {percentile}% of today's players!
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* Word breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="w-full"
        >
          <h2
            className="text-xs font-semibold uppercase tracking-widest mb-2"
            style={{ color: '#78716C', fontFamily: "'DM Sans', sans-serif" }}
          >
            Word Breakdown
          </h2>
          <div className="flex flex-col gap-1 max-h-40 overflow-y-auto">
            {submittedWords.length === 0 ? (
              <p className="text-sm text-stone-400 py-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                No words forged — better luck next time!
              </p>
            ) : (
              [...submittedWords]
                .sort((a, b) => b.score - a.score)
                .map((w, i) => (
                  <motion.div
                    key={w.word}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.05 }}
                    className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white border border-[#E7E5E4]"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono text-sm font-semibold tracking-wider"
                        style={{ fontFamily: "'JetBrains Mono', monospace", color: '#1C1917' }}
                      >
                        {w.word}
                      </span>
                      {w.isCombo && (
                        <span
                          className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                          style={{ backgroundColor: '#FEF3C7', color: '#92400E', fontFamily: "'DM Sans', sans-serif" }}
                        >
                          combo
                        </span>
                      )}
                    </div>
                    <span
                      className="text-sm font-bold tabular-nums"
                      style={{ color: w.isCombo ? '#D97706' : '#78716C', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      +{w.score}
                    </span>
                  </motion.div>
                ))
            )}
          </div>
        </motion.div>

        {/* Nickname + leaderboard submission */}
        {isSupabaseEnabled && !nickSubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="w-full"
          >
            <p
              className="text-sm font-semibold mb-2"
              style={{ color: '#44403C', fontFamily: "'DM Sans', sans-serif" }}
            >
              Add your score to today's leaderboard:
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={20}
                placeholder="Your name (optional)"
                value={nickname}
                onChange={e => setNickname(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') void handleNicknameSubmit() }}
                className="flex-1 px-3 py-2 rounded-xl border border-[#E7E5E4] text-sm bg-white focus:outline-none focus:border-amber-400"
                style={{ fontFamily: "'DM Sans', sans-serif", color: '#1C1917' }}
              />
              <button
                onClick={() => void handleNicknameSubmit()}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: '#F59E0B', fontFamily: "'DM Sans', sans-serif" }}
              >
                Submit
              </button>
            </div>
          </motion.div>
        )}

        {/* Leaderboard */}
        {isSupabaseEnabled && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="w-full"
          >
            <div className="flex items-center gap-2 mb-2">
              <Trophy size={14} color="#F59E0B" />
              <h2
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: '#78716C', fontFamily: "'DM Sans', sans-serif" }}
              >
                Today's Top Players
              </h2>
            </div>

            {loadingBoard ? (
              <div className="flex flex-col gap-1.5">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-10 rounded-lg bg-stone-100 animate-pulse" />
                ))}
              </div>
            ) : leaderboard.length === 0 ? (
              <p className="text-sm text-stone-400 py-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                No scores yet — be the first!
              </p>
            ) : (
              <div className="flex flex-col gap-1">
                {leaderboard.slice(0, 10).map((entry, i) => (
                  <div
                    key={entry.id}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white border border-[#E7E5E4]"
                  >
                    <span
                      className="w-5 text-xs font-bold text-center"
                      style={{ color: i === 0 ? '#D97706' : '#78716C', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {i + 1}
                    </span>
                    <span
                      className="flex-1 text-sm font-semibold truncate"
                      style={{ color: '#1C1917', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {entry.nickname || 'Anonymous'}
                    </span>
                    <span
                      className="text-sm font-bold tabular-nums"
                      style={{ color: '#44403C', fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {entry.score.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Share button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full"
        >
          <button
            onClick={() => void handleShare()}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm transition-all hover:opacity-90 hover:shadow-md"
            style={{
              backgroundColor: '#1C1917',
              color: '#FAFAF9',
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            <Share2 size={16} />
            {shareSuccess ? 'Copied to clipboard!' : 'Share Results'}
          </button>
        </motion.div>
      </main>
    </div>
  )
}

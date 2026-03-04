import { useEffect, useRef, useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { Logo } from '@/components/Logo'
import { ForgeGrid } from '@/components/ForgeGrid'
import { WordBuilder } from '@/components/WordBuilder'
import { GameTimer } from '@/components/GameTimer'
import { ScoreDisplay } from '@/components/ScoreDisplay'
import { UsedWords } from '@/components/UsedWords'
import { Toast } from '@/components/Toast'
import type { ToastMessage } from '@/components/Toast'
import { useGameStore } from '@/stores/gameStore'

function getToastMessage(reason: string): { message: string; type: 'error' | 'info' } {
  switch (reason) {
    case 'too_short': return { message: 'Need at least 3 letters', type: 'info' }
    case 'not_in_dictionary': return { message: 'Not a valid word', type: 'error' }
    case 'already_used': return { message: 'Already forged that word!', type: 'info' }
    case 'cannot_form': return { message: "Can't make that from these tiles", type: 'error' }
    default: return { message: 'Try another word', type: 'error' }
  }
}

export function GameScreen() {
  const {
    tiles,
    currentWord,
    submittedWords,
    totalScore,
    timeRemaining,
    lastWordWasCombo,
    phase,
    selectLetter,
    deselectLetter,
    clearCurrentWord,
    submitWord,
    tickTimer,
    endGame,
  } = useGameStore()

  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [flashState, setFlashState] = useState<'idle' | 'valid' | 'invalid'>('idle')
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  // Start timer when in playing phase
  useEffect(() => {
    if (phase !== 'playing') {
      if (timerRef.current) clearInterval(timerRef.current)
      return
    }

    timerRef.current = setInterval(() => {
      tickTimer()
    }, 1000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [phase, tickTimer])

  const addToast = useCallback((message: string, type: ToastMessage['type']) => {
    const id = Math.random().toString(36).slice(2)
    setToasts(prev => [...prev.slice(-2), { id, message, type }])
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const handleTileClick = useCallback((tileId: string) => {
    if (currentWord.includes(tileId)) {
      deselectLetter(tileId)
    } else {
      selectLetter(tileId)
    }
  }, [currentWord, selectLetter, deselectLetter])

  const handleSubmit = useCallback(() => {
    const result = submitWord()

    if (result.success) {
      setFlashState('valid')
      addToast(`+${result.word.score} pts${result.word.isCombo ? ' (COMBO!)' : ''}`, 'success')
      setTimeout(() => setFlashState('idle'), 350)
    } else {
      setFlashState('invalid')
      const { message, type } = getToastMessage(result.reason)
      addToast(message, type)
      setTimeout(() => setFlashState('idle'), 350)
    }
  }, [submitWord, addToast])

  // Keyboard support: Enter to submit, Backspace/Escape to clear
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (phase !== 'playing') return
      if (e.key === 'Enter') handleSubmit()
      if (e.key === 'Backspace' || e.key === 'Escape') clearCurrentWord()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [phase, handleSubmit, clearCurrentWord])

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-[#E7E5E4] bg-parchment sticky top-0 z-30">
        <Logo size="sm" />
        <div className="text-xs font-semibold" style={{ color: '#78716C', fontFamily: "'DM Sans', sans-serif" }}>
          {submittedWords.length} word{submittedWords.length !== 1 ? 's' : ''} forged
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center px-4 py-4 gap-4 max-w-md mx-auto w-full">
        {/* Score + Timer row */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full flex items-start justify-between gap-4"
        >
          <ScoreDisplay score={totalScore} isCombo={lastWordWasCombo} />
          <div className="flex-1 max-w-44 pt-1">
            <GameTimer seconds={timeRemaining} totalSeconds={90} />
          </div>
        </motion.div>

        {/* Forge grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full"
        >
          <ForgeGrid
            tiles={tiles}
            selectedIds={currentWord}
            onTileClick={handleTileClick}
          />
        </motion.div>

        {/* Word builder */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="w-full"
        >
          <WordBuilder
            selectedIds={currentWord}
            tiles={tiles}
            onClear={clearCurrentWord}
            onSubmit={handleSubmit}
            flashState={flashState}
          />
        </motion.div>

        {/* Used words */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full flex flex-col gap-2"
        >
          <h2
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: '#78716C', fontFamily: "'DM Sans', sans-serif" }}
          >
            Forged Words
          </h2>
          <UsedWords words={submittedWords} />
        </motion.div>
      </main>

      {/* Toast notifications */}
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}

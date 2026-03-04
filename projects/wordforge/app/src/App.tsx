import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { DevToolsPanel } from './components/DevToolsPanel'
import { HomeScreen } from '@/screens/HomeScreen'
import { GameScreen } from '@/screens/GameScreen'
import { ResultsScreen } from '@/screens/ResultsScreen'
import { PrivacyScreen } from '@/screens/PrivacyScreen'
import { CookieConsent, useCookieConsent } from '@/components/CookieConsent'
import { useGameStore } from '@/stores/gameStore'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
}

const pageTransition = { duration: 0.25, ease: 'easeInOut' }

export default function App() {
  const { phase, startGame, resetForToday, puzzleNumber } = useGameStore()
  const { consent, accept, reject } = useCookieConsent()
  const [showPrivacy, setShowPrivacy] = useState(false)

  // Privacy page — simple overlay (no router for MVP)
  if (showPrivacy) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#FAFAF9' }}>
        <PrivacyScreen onBack={() => setShowPrivacy(false)} />
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAFAF9' }}>
      <AnimatePresence mode="wait">
        {phase === 'idle' && (
          <motion.div
            key="home"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <HomeScreen
              puzzleNumber={puzzleNumber}
              onStart={startGame}
              onShowLeaderboard={startGame}
            />
          </motion.div>
        )}

        {phase === 'playing' && (
          <motion.div
            key="game"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <GameScreen />
          </motion.div>
        )}

        {phase === 'results' && (
          <motion.div
            key="results"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <ResultsScreen onRestart={resetForToday} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cookie consent banner — shows until user decides */}
      {consent === null && (
        <CookieConsent onAccept={accept} onReject={reject} onPrivacyClick={() => setShowPrivacy(true)} />
      )}
      <DevToolsPanel />
    </div>
  )
}

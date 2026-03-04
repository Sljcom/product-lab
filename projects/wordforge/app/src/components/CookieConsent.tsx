import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CONSENT_KEY = 'wf_cookie_consent'

type ConsentState = 'accepted' | 'rejected' | null

function getStoredConsent(): ConsentState {
  try {
    const val = localStorage.getItem(CONSENT_KEY)
    if (val === 'accepted' || val === 'rejected') return val
    return null
  } catch {
    return null
  }
}

function storeConsent(state: 'accepted' | 'rejected'): void {
  try {
    localStorage.setItem(CONSENT_KEY, state)
  } catch {
    // localStorage unavailable — gracefully ignore
  }
}

export function useCookieConsent() {
  const [consent, setConsentState] = useState<ConsentState>(() => getStoredConsent())

  const accept = () => {
    storeConsent('accepted')
    setConsentState('accepted')
  }

  const reject = () => {
    storeConsent('rejected')
    setConsentState('rejected')
  }

  return { consent, accept, reject }
}

interface CookieConsentProps {
  onAccept: () => void
  onReject: () => void
  onPrivacyClick?: () => void
}

export function CookieConsent({ onAccept, onReject, onPrivacyClick }: CookieConsentProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 80 }}
        transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2"
        role="dialog"
        aria-label="Cookie consent"
        aria-modal="true"
      >
        <div
          className="max-w-lg mx-auto rounded-2xl shadow-2xl border border-white/20 p-5"
          style={{ backgroundColor: '#1C1917' }}
        >
          <p
            className="text-sm mb-4"
            style={{ color: '#D6D3D1', fontFamily: "'DM Sans', sans-serif" }}
          >
            WordForge uses cookies to remember your preferences and save your game state. We don't use
            advertising or tracking cookies. See our{' '}
            {onPrivacyClick ? (
              <button
                onClick={onPrivacyClick}
                className="underline text-amber-400 hover:text-amber-300 transition-colors"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                privacy policy
              </button>
            ) : (
              <a
                href="/privacy"
                className="underline text-amber-400 hover:text-amber-300 transition-colors"
              >
                privacy policy
              </a>
            )}
            .
          </p>

          <div className="flex gap-3">
            <button
              onClick={onReject}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-white/10"
              style={{
                color: '#D6D3D1',
                borderColor: '#44403C',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Reject Non-Essential
            </button>
            <button
              onClick={onAccept}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
              style={{
                backgroundColor: '#F59E0B',
                color: '#1C1917',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Accept All
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

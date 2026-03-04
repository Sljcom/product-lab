import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Link } from 'react-router-dom'

const CONSENT_KEY = 'typerace_cookie_consent'
const CONSENT_VERSION = '1'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY)
    if (!stored) {
      // Small delay to avoid flash on initial load
      const timer = setTimeout(() => setVisible(true), 800)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: true, version: CONSENT_VERSION, date: new Date().toISOString() }))
    setVisible(false)
    // Analytics can be initialized here
  }

  const handleReject = () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: false, version: CONSENT_VERSION, date: new Date().toISOString() }))
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-24 left-4 right-4 z-50 mx-auto max-w-lg rounded-xl border border-[var(--color-mist)] bg-[var(--color-slate)] p-4 shadow-[var(--shadow-card)] md:bottom-6"
          role="dialog"
          aria-label="Cookie preferences"
        >
          <div className="flex items-start gap-3">
            <Cookie className="mt-0.5 size-5 shrink-0 text-[var(--color-race-gold)]" />
            <div className="flex-1">
              <p className="text-sm text-[var(--color-cloud)]">
                We use essential cookies to keep you logged in, and optional analytics cookies to improve the site.{' '}
                <Link to="/privacy" className="text-[var(--color-race-gold)] hover:underline" onClick={handleReject}>
                  Learn more
                </Link>
              </p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="secondary" onClick={handleReject}>
                  Reject optional
                </Button>
                <Button size="sm" onClick={handleAccept}>
                  Accept all
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

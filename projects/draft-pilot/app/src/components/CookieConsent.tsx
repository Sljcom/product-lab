import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

const CONSENT_KEY = 'draftpilot-cookie-consent'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY)
    if (!consent) {
      setVisible(true)
    }
  }, [])

  function handleAccept() {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: true, date: new Date().toISOString() }))
    setVisible(false)
  }

  function handleDismiss() {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: false, date: new Date().toISOString() }))
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-800">
      <div className="mx-auto flex max-w-3xl items-center gap-4">
        <div className="flex-1">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            DraftPilot uses <strong>no cookies or tracking</strong>. Your documents are stored in your browser&apos;s
            localStorage and never leave your device.{' '}
            <a href="/privacy" className="text-ink-600 underline hover:text-ink-800">Learn more</a>
          </p>
        </div>
        <button
          onClick={handleAccept}
          className="shrink-0 rounded-md bg-ink-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-ink-700"
        >
          Got it
        </button>
        <button
          onClick={handleDismiss}
          className="shrink-0 rounded-md p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
          aria-label="Dismiss"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}

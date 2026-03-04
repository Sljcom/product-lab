import { useState, useEffect } from 'react'
import { Button } from './Button'

const CONSENT_KEY = 'carecircle-cookie-consent'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY)
    if (!consent) {
      setVisible(true)
    }
  }, [])

  function handleAccept() {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: true, timestamp: new Date().toISOString() }))
    setVisible(false)
  }

  function handleReject() {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: false, timestamp: new Date().toISOString() }))
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-stone-200 bg-white p-4 shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-6">
      <p className="text-sm text-stone-600">
        CareCircle uses only essential cookies for authentication and session management.
        We do not use analytics or tracking cookies. See our{' '}
        <a href="/privacy" className="text-teal-600 underline hover:text-teal-700">
          Privacy Policy
        </a>{' '}
        for details.
      </p>
      <div className="mt-3 flex gap-2 sm:mt-0 sm:shrink-0">
        <Button variant="secondary" size="sm" onClick={handleReject}>
          Reject
        </Button>
        <Button size="sm" onClick={handleAccept}>
          Accept
        </Button>
      </div>
    </div>
  )
}

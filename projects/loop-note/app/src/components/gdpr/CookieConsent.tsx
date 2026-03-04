import { useState, useEffect } from 'react'
import { getConsentStatus, setConsentStatus } from '@/lib/consent'
import { Button } from '@/components/ui/Button'
import { Cookie } from 'lucide-react'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const status = getConsentStatus()
    if (!status) setVisible(true)
  }, [])

  if (!visible) return null

  function handleAccept() {
    setConsentStatus('accepted')
    setVisible(false)
  }

  function handleReject() {
    setConsentStatus('rejected')
    setVisible(false)
  }

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6"
    >
      <div className="max-w-2xl mx-auto bg-twilight border border-mist rounded-2xl p-5 shadow-elevated flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex-shrink-0 text-violet">
          <Cookie size={24} strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <p className="text-sm text-cream font-medium mb-1">Cookies & Privacy</p>
          <p className="text-xs text-pewter leading-relaxed">
            We use essential cookies to keep you logged in. Optional analytics cookies help us improve LoopNote.{' '}
            <a href="/privacy" className="text-lavender hover:underline">Privacy Policy</a>
          </p>
        </div>
        <div className="flex gap-2 shrink-0 self-stretch sm:self-auto items-center">
          <Button variant="ghost" size="sm" onClick={handleReject}>
            Reject
          </Button>
          <Button variant="primary" size="sm" onClick={handleAccept}>
            Accept
          </Button>
        </div>
      </div>
    </div>
  )
}

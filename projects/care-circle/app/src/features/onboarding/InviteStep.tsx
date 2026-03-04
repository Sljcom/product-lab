import { useState } from 'react'
import { Users, Copy, Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/Button'

interface InviteStepProps {
  circleId: string
  onFinish: () => void
}

export function InviteStep({ circleId, onFinish }: InviteStepProps) {
  const [copied, setCopied] = useState(false)

  const inviteLink = `${window.location.origin}/join/${circleId}`

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(inviteLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea')
      textarea.value = inviteLink
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50">
          <Users size={32} className="text-teal-600" />
        </div>
        <h2 className="font-heading text-xl font-bold text-stone-900">
          Invite Family Members
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Share this link with family members so they can join your care circle.
          Everyone with the link can view and contribute to care updates.
        </p>
      </div>

      {/* Invite link */}
      <div className="rounded-lg border border-stone-200 bg-stone-50 p-3">
        <p className="mb-2 text-xs font-medium text-stone-500">Invite Link</p>
        <div className="flex items-center gap-2">
          <code className="min-w-0 flex-1 truncate text-sm text-stone-700">
            {inviteLink}
          </code>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleCopy}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>
      </div>

      <p className="mt-4 text-xs text-stone-400 text-center">
        You can always invite more people later from Settings.
      </p>

      <div className="mt-6">
        <Button onClick={onFinish} size="lg" className="w-full">
          Go to Dashboard
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  )
}

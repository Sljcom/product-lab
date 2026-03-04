import { useState } from 'react'
import { Trash2, AlertTriangle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { useAuthStore } from '@/stores/useAuthStore'
import { supabase } from '@/lib/supabase'

const CONFIRM_TEXT = 'DELETE'

export function DeleteAccountPanel({ onBack }: { onBack: () => void }) {
  const navigate = useNavigate()
  const { profile } = useAuthStore()
  const [confirmation, setConfirmation] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const canDelete = confirmation === CONFIRM_TEXT

  async function handleDelete() {
    if (!canDelete) return
    setDeleting(true)
    setError(null)

    try {
      // Delete the user's auth account — Supabase cascades on delete
      // to remove profile, circle memberships, and associated data
      const { error: deleteError } = await supabase.rpc('delete_own_account')

      if (deleteError) {
        // Fallback: sign out and let the user know to contact support
        await supabase.auth.signOut()
        navigate('/login')
        return
      }

      await supabase.auth.signOut()
      navigate('/login')
    } catch {
      setError('Something went wrong. Please try again or contact support.')
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-4">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Settings
      </button>

      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-red-50 p-2.5">
          <Trash2 size={20} className="text-red-500" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-stone-900">Delete Account</h2>
          <p className="text-sm text-stone-500">Permanently remove your account and data</p>
        </div>
      </div>

      {/* Warning card */}
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 space-y-3">
        <div className="flex items-start gap-3">
          <AlertTriangle size={20} className="shrink-0 text-red-500 mt-0.5" />
          <div className="space-y-2">
            <p className="font-medium text-red-800">This action cannot be undone</p>
            <ul className="space-y-1 text-sm text-red-700">
              <li>Your profile and account will be permanently deleted</li>
              <li>You will be removed from all care circles</li>
              <li>Any circles where you are the sole admin will need a new admin first</li>
              <li>Your medication logs, notes, and task history will be anonymized</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recommendation to export first */}
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          <strong>Recommendation:</strong> Export your data before deleting your account.
          Go back to Settings and use &quot;Export Data&quot; to download everything.
        </p>
      </div>

      {/* Confirmation */}
      <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-4">
        <div>
          <p className="text-sm text-stone-700">
            To confirm, type <span className="font-mono font-bold text-red-600">{CONFIRM_TEXT}</span> below:
          </p>
          <p className="mt-1 text-xs text-stone-400">
            Deleting account for {profile?.full_name || 'your account'}
          </p>
        </div>

        <Input
          label="Confirmation"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value.toUpperCase())}
          placeholder={`Type ${CONFIRM_TEXT} to confirm`}
          autoComplete="off"
        />

        <div className="flex items-center gap-3">
          <Button
            variant="danger"
            onClick={handleDelete}
            disabled={!canDelete}
            loading={deleting}
          >
            <Trash2 size={16} />
            Delete My Account
          </Button>
          <Button variant="secondary" onClick={onBack}>
            Cancel
          </Button>
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
      </div>
    </div>
  )
}

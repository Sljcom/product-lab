import { useState } from 'react'
import { Settings, Copy, Check } from 'lucide-react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { useCircle, useMyRole } from '@/hooks/useCircle'
import { useUIStore } from '@/stores/useUIStore'
import { supabase } from '@/lib/supabase'

export function CircleSettingsPanel({ onBack }: { onBack: () => void }) {
  const { data: circle } = useCircle()
  const { data: myRole } = useMyRole()
  const { activeCircleId } = useUIStore()
  const queryClient = useQueryClient()
  const isAdmin = myRole === 'admin'

  const [name, setName] = useState(circle?.name ?? '')
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)

  const inviteCode = activeCircleId ? activeCircleId.slice(0, 8).toUpperCase() : ''
  const inviteLink = activeCircleId
    ? `${window.location.origin}/join/${activeCircleId}`
    : ''

  const updateCircle = useMutation({
    mutationFn: async (newName: string) => {
      if (!activeCircleId) throw new Error('No circle selected')
      const { error } = await supabase
        .from('circles')
        .update({ name: newName, updated_at: new Date().toISOString() })
        .eq('id', activeCircleId)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['circle'] })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    },
  })

  function handleCopyLink() {
    navigator.clipboard.writeText(inviteLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleSave() {
    const trimmed = name.trim()
    if (trimmed && trimmed !== circle?.name) {
      updateCircle.mutate(trimmed)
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
        <div className="rounded-lg bg-teal-50 p-2.5">
          <Settings size={20} className="text-teal-600" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-stone-900">Circle Settings</h2>
          <p className="text-sm text-stone-500">Manage your care circle</p>
        </div>
      </div>

      {/* Circle name */}
      <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-4">
        <h3 className="font-medium text-stone-800">Circle Name</h3>
        {isAdmin ? (
          <div className="space-y-3">
            <Input
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mom's Care Circle"
              maxLength={60}
            />
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                onClick={handleSave}
                disabled={!name.trim() || name.trim() === circle?.name}
                loading={updateCircle.isPending}
              >
                {saved ? 'Saved!' : 'Save Name'}
              </Button>
              {updateCircle.isError && (
                <p className="text-sm text-red-600">Failed to update. Try again.</p>
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-stone-600">{circle?.name}</p>
        )}
      </div>

      {/* Invite section */}
      <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-4">
        <h3 className="font-medium text-stone-800">Invite Family Members</h3>
        <p className="text-sm text-stone-500">
          Share this link or code to invite people to your care circle.
        </p>

        {/* Invite code */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-stone-700">Invite Code</label>
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 font-mono text-sm text-stone-700 tracking-wider">
              {inviteCode}
            </div>
          </div>
        </div>

        {/* Invite link */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-stone-700">Invite Link</label>
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1 truncate rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-500">
              {inviteLink}
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyLink}
              className="shrink-0"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={14} />
                  Copy
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {!isAdmin && (
        <p className="text-xs text-stone-400 text-center">
          Only admins can edit circle settings.
        </p>
      )}
    </div>
  )
}

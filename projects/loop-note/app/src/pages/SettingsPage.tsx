import { useState } from 'react'
import { Download, Trash2, LogOut, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/stores/useAuthStore'
import { supabase, DEMO_MODE } from '@/lib/supabase'
import { useEntries } from '@/hooks/useEntries'
import { toastEmitter } from '@/components/ui/Toast'
import { useNavigate } from 'react-router-dom'
import { setConsentStatus } from '@/lib/consent'

export function SettingsPage() {
  const { profile, user } = useAuthStore()
  const { entries } = useEntries()
  const navigate = useNavigate()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  function handleExport() {
    const data = {
      exported_at: new Date().toISOString(),
      user_id: user?.id ?? 'demo',
      entries,
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `loopnote-export-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    toastEmitter.show(`Exported ${entries.length} entries`)
  }

  async function handleSignOut() {
    if (!DEMO_MODE) await supabase.auth.signOut()
    void navigate('/')
  }

  async function handleDeleteAccount() {
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    setIsDeleting(true)
    try {
      if (!DEMO_MODE) {
        // Delete entries first, then account
        await supabase.from('journal_entries').delete().eq('user_id', user!.id)
        await supabase.from('profiles').delete().eq('id', user!.id)
        await supabase.auth.signOut()
      }
      toastEmitter.show('Account deleted')
      void navigate('/')
    } catch {
      toastEmitter.show('Failed to delete account', 'error')
      setIsDeleting(false)
      setConfirmDelete(false)
    }
  }

  function handleCookiePrefs() {
    // Reset consent so banner shows again
    setConsentStatus('rejected')
    toastEmitter.show('Cookie preferences reset — reload the page to see the banner')
  }

  return (
    <div className="p-6 max-w-xl mx-auto flex flex-col gap-8">
      <h1 className="text-3xl font-serif text-cream">Settings</h1>

      {/* Account info */}
      <section className="bg-twilight border border-mist rounded-xl p-5 flex flex-col gap-4">
        <h2 className="text-sm font-medium text-pewter uppercase tracking-wider">Account</h2>
        <div className="flex flex-col gap-1">
          <p className="text-sm text-cream">{profile?.display_name ?? user?.email ?? 'Demo User'}</p>
          <p className="text-xs text-pewter">{user?.email ?? 'demo@loopnote.app'}</p>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="text-xs px-2.5 py-1 rounded-full font-medium"
            style={{ background: profile?.is_pro ? '#8B5CF620' : '#2A2C45', color: profile?.is_pro ? '#C4B5FD' : '#9CA3AF', border: '1px solid', borderColor: profile?.is_pro ? '#8B5CF6' : '#383A58' }}
          >
            {profile?.is_pro ? 'Pro' : 'Free plan'}
          </div>
        </div>
      </section>

      {/* Data */}
      <section className="bg-twilight border border-mist rounded-xl p-5 flex flex-col gap-4">
        <h2 className="text-sm font-medium text-pewter uppercase tracking-wider">Your Data</h2>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-cream">Export journal</p>
              <p className="text-xs text-pewter">{entries.length} entries as JSON</p>
            </div>
            <Button variant="secondary" size="sm" onClick={handleExport}>
              <Download size={14} strokeWidth={1.5} />
              Export
            </Button>
          </div>

          <div className="border-t border-mist pt-3 flex items-center justify-between">
            <div>
              <p className="text-sm text-cream">Cookie preferences</p>
              <p className="text-xs text-pewter">Manage consent settings</p>
            </div>
            <Button variant="ghost" size="sm" onClick={handleCookiePrefs}>
              Manage
            </Button>
          </div>
        </div>
      </section>

      {/* Danger zone */}
      <section className="bg-twilight border border-coral/30 rounded-xl p-5 flex flex-col gap-4">
        <h2 className="text-sm font-medium text-coral uppercase tracking-wider flex items-center gap-2">
          <AlertTriangle size={14} strokeWidth={1.5} />
          Danger Zone
        </h2>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-cream">Sign out</p>
              <p className="text-xs text-pewter">Sign out of all sessions</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => void handleSignOut()}>
              <LogOut size={14} strokeWidth={1.5} />
              Sign out
            </Button>
          </div>

          <div className="border-t border-mist pt-3 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-cream">Delete account</p>
              <p className="text-xs text-pewter">Permanently delete your account and all {entries.length} entries. This cannot be undone.</p>
            </div>
            <Button
              variant={confirmDelete ? 'danger' : 'ghost'}
              size="sm"
              isLoading={isDeleting}
              onClick={() => void handleDeleteAccount()}
              className="shrink-0"
            >
              <Trash2 size={14} strokeWidth={1.5} />
              {confirmDelete ? 'Confirm' : 'Delete'}
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, Bell, Shield, Download, Trash2, LogOut, Settings } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Avatar } from '@/components/Avatar'
import { useAuthStore } from '@/stores/useAuthStore'
import { useMyRole } from '@/hooks/useCircle'
import { supabase } from '@/lib/supabase'
import { ROLE_LABELS } from '@/lib/constants'
import { CircleMembersPanel } from './CircleMembersPanel'
import { CircleSettingsPanel } from './CircleSettingsPanel'
import { ExportDataPanel } from './ExportDataPanel'
import { DeleteAccountPanel } from './DeleteAccountPanel'

type SettingsPanel = 'main' | 'members' | 'circle' | 'export' | 'delete'

const SETTINGS_ITEMS: {
  panel: SettingsPanel
  icon: typeof Users
  label: string
  description: string
}[] = [
  { panel: 'circle', icon: Settings, label: 'Circle Settings', description: 'Edit circle name, invite members' },
  { panel: 'members', icon: Users, label: 'Circle Members', description: 'Manage who has access to this care circle' },
  { panel: 'export', icon: Download, label: 'Export Data', description: 'Download all your care circle data' },
]

export function SettingsPage() {
  const { profile } = useAuthStore()
  const { data: myRole } = useMyRole()
  const navigate = useNavigate()
  const [activePanel, setActivePanel] = useState<SettingsPanel>('main')

  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/login')
  }

  function goBack() {
    setActivePanel('main')
  }

  if (activePanel !== 'main') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activePanel}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
        >
          {activePanel === 'members' && <CircleMembersPanel onBack={goBack} />}
          {activePanel === 'circle' && <CircleSettingsPanel onBack={goBack} />}
          {activePanel === 'export' && <ExportDataPanel onBack={goBack} />}
          {activePanel === 'delete' && <DeleteAccountPanel onBack={goBack} />}
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold text-stone-900">Settings</h1>

      {/* Profile card */}
      <div className="rounded-xl border border-stone-200 bg-white p-5">
        <div className="flex items-center gap-4">
          <Avatar name={profile?.full_name || 'User'} imageUrl={profile?.avatar_url} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="text-lg font-semibold text-stone-800">{profile?.full_name || 'User'}</p>
            <p className="text-sm text-stone-500">{myRole ? ROLE_LABELS[myRole] : 'Member'}</p>
          </div>
        </div>
      </div>

      {/* Settings items */}
      <div className="divide-y divide-stone-100 rounded-xl border border-stone-200 bg-white">
        {SETTINGS_ITEMS.map(({ panel, icon: Icon, label, description }) => (
          <button
            key={panel}
            onClick={() => setActivePanel(panel)}
            className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-stone-50"
          >
            <div className="rounded-lg bg-stone-100 p-2.5">
              <Icon size={20} className="text-stone-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-stone-800">{label}</p>
              <p className="text-sm text-stone-500">{description}</p>
            </div>
            <svg className="h-5 w-5 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ))}

        {/* Privacy link — navigates to privacy page */}
        <button
          onClick={() => navigate('/privacy')}
          className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-stone-50"
        >
          <div className="rounded-lg bg-stone-100 p-2.5">
            <Shield size={20} className="text-stone-600" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-stone-800">Privacy</p>
            <p className="text-sm text-stone-500">View privacy policy and data practices</p>
          </div>
          <svg className="h-5 w-5 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Notifications placeholder */}
        <div className="flex w-full items-center gap-4 p-4 text-left opacity-50 cursor-not-allowed">
          <div className="rounded-lg bg-stone-100 p-2.5">
            <Bell size={20} className="text-stone-600" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-stone-800">Notifications</p>
            <p className="text-sm text-stone-500">Coming soon</p>
          </div>
        </div>
      </div>

      {/* Account section */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">Account</h2>
        <div className="rounded-xl border border-stone-200 bg-white">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-stone-50"
          >
            <div className="rounded-lg bg-stone-100 p-2.5">
              <LogOut size={20} className="text-stone-600" />
            </div>
            <div>
              <p className="font-medium text-stone-800">Sign Out</p>
              <p className="text-sm text-stone-500">Sign out of your account</p>
            </div>
          </button>
          <div className="border-t border-stone-100">
            <button
              onClick={() => setActivePanel('delete')}
              className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-red-50"
            >
              <div className="rounded-lg bg-red-50 p-2.5">
                <Trash2 size={20} className="text-red-500" />
              </div>
              <div>
                <p className="font-medium text-red-600">Delete Account</p>
                <p className="text-sm text-stone-500">Permanently delete your account and all data</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

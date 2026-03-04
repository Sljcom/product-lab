import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { EditorPage } from '@/features/editor/EditorPage'
import { LandingPage } from '@/features/landing/LandingPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { CookieConsent } from '@/components/CookieConsent'
import { DevToolsPanel } from '@/components/DevToolsPanel'
import { useEditorStore } from '@/stores/useEditorStore'
import { useSettingsStore } from '@/stores/useSettingsStore'

export function App() {
  const init = useEditorStore((s) => s.init)
  const theme = useSettingsStore((s) => s.theme)

  useEffect(() => {
    init()
  }, [init])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/write" element={<EditorPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <CookieConsent />
      <DevToolsPanel />
    </BrowserRouter>
  )
}

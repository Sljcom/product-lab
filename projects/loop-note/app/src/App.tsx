import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useEffect } from 'react'
import { supabase, DEMO_MODE } from '@/lib/supabase'
import { useAuthStore } from '@/stores/useAuthStore'
import { CookieConsent } from '@/components/gdpr/CookieConsent'
import { ToastContainer } from '@/components/ui/Toast'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { AppLayout } from '@/components/layout/AppLayout'
import { LandingPage } from '@/pages/LandingPage'
import { JournalPage } from '@/pages/JournalPage'
import { InsightsPage } from '@/pages/InsightsPage'
import { UpgradePage } from '@/pages/UpgradePage'
import { SettingsPage } from '@/pages/SettingsPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { LoginPage } from '@/pages/LoginPage'
import { SignupPage } from '@/pages/SignupPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1 },
  },
})

function AuthProvider() {
  const { setSession, setLoading } = useAuthStore()

  useEffect(() => {
    if (DEMO_MODE) {
      setSession({
        access_token: 'demo',
        token_type: 'bearer',
        expires_in: 99999,
        refresh_token: 'demo',
        user: {
          id: 'demo-user',
          aud: 'authenticated',
          role: 'authenticated',
          email: 'demo@loopnote.app',
          created_at: new Date().toISOString(),
          app_metadata: {},
          user_metadata: {},
          identities: [],
          factors: [],
          updated_at: new Date().toISOString(),
        },
      })
      setLoading(false)
      return
    }

    void supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [setSession, setLoading])

  return null
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route
            path="/journal"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <JournalPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/insights"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <InsightsPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/upgrade"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <UpgradePage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <SettingsPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <CookieConsent />
        <ToastContainer />
      </BrowserRouter>
    </QueryClientProvider>
  )
}

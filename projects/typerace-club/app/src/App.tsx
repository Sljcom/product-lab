import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DevToolsPanel } from './components/DevToolsPanel'
import { AppLayout } from '@/components/layout/AppLayout'
import { useAuthInit } from '@/hooks/useAuth'

// Pages
import { HomePage } from '@/pages/HomePage'
import { DailyRacePage } from '@/pages/DailyRacePage'
import { MultiplayerPage } from '@/pages/MultiplayerPage'
import { LeaderboardPage } from '@/pages/LeaderboardPage'
import { ClubHubPage } from '@/pages/ClubHubPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { SignInPage } from '@/pages/SignInPage'
import { SignUpPage } from '@/pages/SignUpPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

// Auth callback from OAuth
import { AuthCallback } from '@/features/auth/AuthCallback'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
})

function AppRoutes() {
  // Initialize auth listener (Supabase session sync)
  useAuthInit()

  return (
    <Routes>
      {/* All routes share the AppLayout shell (Navbar + footer + CookieConsent) */}
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />

        {/* Race routes — match navbar links (/race/daily, /race/multiplayer) */}
        <Route path="race/daily" element={<DailyRacePage />} />
        <Route path="race/multiplayer" element={<MultiplayerPage />} />

        {/* Navigation */}
        <Route path="leaderboard" element={<LeaderboardPage />} />
        <Route path="clubs" element={<ClubHubPage />} />

        {/* Auth */}
        <Route path="signin" element={<SignInPage />} />
        <Route path="signup" element={<SignUpPage />} />
        {/* Redirect auth/ prefixed links used in some components */}
        <Route path="auth/signin" element={<Navigate to="/signin" replace />} />
        <Route path="auth/signup" element={<Navigate to="/signup" replace />} />
        <Route path="auth/callback" element={<AuthCallback />} />

        {/* Protected */}
        <Route path="profile" element={<ProfilePage />} />

        {/* Misc */}
        <Route path="privacy" element={<PrivacyPage />} />

        {/* Catch-all */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
        <DevToolsPanel />
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App

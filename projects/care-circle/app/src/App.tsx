import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import { Layout } from '@/components/Layout'
import { ProtectedRoute } from '@/features/auth/ProtectedRoute'
import { LoginPage } from '@/features/auth/LoginPage'
import { SignupPage } from '@/features/auth/SignupPage'
import { AuthCallback } from '@/features/auth/AuthCallback'
import { LandingPage } from '@/features/landing/LandingPage'
import { FeedPage } from '@/features/feed/FeedPage'
import { MedicationsPage } from '@/features/medications/MedicationsPage'
import { CalendarPage } from '@/features/calendar/CalendarPage'
import { TasksPage } from '@/features/tasks/TasksPage'
import { SettingsPage } from '@/features/settings/SettingsPage'
import { OnboardingFlow } from '@/features/onboarding/OnboardingFlow'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { DevToolsPanel } from '@/components/DevToolsPanel'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/privacy" element={<PrivacyPage />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/onboarding" element={<OnboardingFlow />} />
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<FeedPage />} />
              <Route path="/medications" element={<MedicationsPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
      <DevToolsPanel />
    </QueryClientProvider>
  )
}

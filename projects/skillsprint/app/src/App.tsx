import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryProvider } from "@/providers/QueryProvider";
import { DevToolsPanel } from './components/DevToolsPanel';
import { AuthProvider } from "@/providers/AuthProvider";
import { ToastContainer } from "@/components/ui/Toast";
import { CookieConsent } from "@/components/CookieConsent";
import { Celebrations } from "@/features/gamification/Celebrations";

// Layouts
import { AppLayout } from "@/components/layout/AppLayout";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { AuthGuard } from "@/features/auth/AuthGuard";

// Auth pages
import { LoginPage } from "@/features/auth/LoginPage";
import { SignupPage } from "@/features/auth/SignupPage";
import { AuthCallback } from "@/features/auth/AuthCallback";

// App pages
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { CatalogPage } from "@/features/catalog/CatalogPage";
import { SprintDetailPage } from "@/features/catalog/SprintDetailPage";
import { SessionPage } from "@/features/learning/SessionPage";
import { ProgressPage } from "@/features/progress/ProgressPage";
import { SettingsPage } from "@/features/settings/SettingsPage";

// Static pages
import { LandingPage } from "@/pages/LandingPage";
import { PricingPage } from "@/pages/PricingPage";
import { PrivacyPolicy } from "@/pages/PrivacyPolicy";
import { TermsOfService } from "@/pages/TermsOfService";

export default function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Marketing / Public routes */}
            <Route element={<MarketingLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
            </Route>

            {/* Auth routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/auth/callback" element={<AuthCallback />} />

            {/* Protected app routes */}
            <Route element={<AuthGuard />}>
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/sprints" element={<CatalogPage />} />
                <Route path="/sprints/:id" element={<SprintDetailPage />} />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>
              <Route path="/learn/:sprintId" element={<SessionPage />} />
            </Route>
          </Routes>

          <Celebrations />
          <CookieConsent />
          <ToastContainer />
          <DevToolsPanel />
        </BrowserRouter>
      </AuthProvider>
    </QueryProvider>
  );
}

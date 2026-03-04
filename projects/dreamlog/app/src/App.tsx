import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DevToolsPanel } from './components/DevToolsPanel';
import { AppShell } from "@/components/layout/AppShell";
import { CookieConsent } from "@/components/gdpr/CookieConsent";
import { DashboardPage } from "@/pages/DashboardPage";
import { LogPage } from "@/pages/LogPage";
import { InsightsPage } from "@/pages/InsightsPage";
import { HistoryPage } from "@/pages/HistoryPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { OnboardingPage } from "@/pages/OnboardingPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { UpgradePage } from "@/pages/UpgradePage";
import { getSettings } from "@/lib/db/settings";
import { useAppStore } from "@/stores/useAppStore";

function AppRouter() {
  const { onboardingComplete, isInitialized } = useAppStore();

  if (!isInitialized) {
    return null;
  }

  if (!onboardingComplete) {
    return (
      <Routes>
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/log" element={<LogPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/upgrade" element={<UpgradePage />} />
      </Route>
      <Route path="/onboarding" element={<OnboardingPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  const { setTheme, setOnboardingComplete, setProStatus, setInitialized } =
    useAppStore();

  useEffect(() => {
    async function init() {
      const settings = await getSettings();
      setTheme(settings.theme);
      setOnboardingComplete(settings.onboardingComplete);
      setProStatus(settings.proStatus);
      setInitialized(true);
    }
    void init();
  }, [setTheme, setOnboardingComplete, setProStatus, setInitialized]);

  return (
    <BrowserRouter>
      <AppRouter />
      <CookieConsent />
      <DevToolsPanel />
    </BrowserRouter>
  );
}

export default App;

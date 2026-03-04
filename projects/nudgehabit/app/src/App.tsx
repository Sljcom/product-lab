import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { DevToolsPanel } from './components/DevToolsPanel';
import { useHabitStore } from "@/stores/habitStore";
import { useSettingsStore } from "@/stores/settingsStore";
import ErrorBoundary from "@/components/ErrorBoundary";

/** Apply dark mode class to <html> based on theme setting */
function useThemeEffect() {
  const theme = useSettingsStore((s) => s.theme);
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme === "light") {
      root.classList.remove("dark");
    } else {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const apply = () => {
        if (mq.matches) root.classList.add("dark");
        else root.classList.remove("dark");
      };
      apply();
      mq.addEventListener("change", apply);
      return () => mq.removeEventListener("change", apply);
    }
  }, [theme]);
}
import Layout from "@/components/Layout";
import Landing from "@/pages/Landing";
import Onboarding from "@/pages/Onboarding";
import Dashboard from "@/pages/Dashboard";
import Garden from "@/pages/Garden";
import History from "@/pages/History";
import Analytics from "@/pages/Analytics";
import Settings from "@/pages/Settings";
import Upgrade from "@/pages/Upgrade";
import Auth from "@/pages/Auth";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";

function AppContent() {
  useThemeEffect();
  const loadAll = useHabitStore((s) => s.loadAll);
  const isLoaded = useHabitStore((s) => s.isLoaded);
  const onboardingComplete = useSettingsStore((s) => s.onboardingComplete);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  if (!isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="mx-auto mb-3 size-8 animate-spin rounded-full border-2 border-gray-300 border-t-green-500" />
          <p className="text-sm text-gray-500">Loading your habits...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public pages without bottom nav */}
      <Route path="/" element={<Landing />} />
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/upgrade" element={<Upgrade />} />

      {/* App pages with bottom nav */}
      <Route element={<Layout />}>
        <Route
          path="/dashboard"
          element={
            onboardingComplete ? <Dashboard /> : <Navigate to="/onboarding" replace />
          }
        />
        <Route path="/garden" element={<Garden />} />
        <Route path="/history" element={<History />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* Fallback */}
      <Route
        path="*"
        element={
          <Navigate to={onboardingComplete ? "/dashboard" : "/"} replace />
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppContent />
        <DevToolsPanel />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;

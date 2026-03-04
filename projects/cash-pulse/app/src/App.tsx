import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { MotionConfig } from "framer-motion";
import { useAppStore } from "@/stores/useAppStore.ts";
import { Layout } from "@/components/Layout.tsx";
import { OnboardingFlow } from "@/features/onboarding/OnboardingFlow.tsx";
import { DashboardPage } from "@/features/dashboard/DashboardPage.tsx";
import { TransactionsPage } from "@/features/transactions/TransactionsPage.tsx";
import { AddTransaction } from "@/features/transactions/AddTransaction.tsx";
import { InsightsPage } from "@/features/insights/InsightsPage.tsx";
import { SettingsPage } from "@/features/settings/SettingsPage.tsx";
import { PrivacyPage } from "@/pages/PrivacyPage.tsx";
import { NotFoundPage } from "@/pages/NotFoundPage.tsx";
import { DevToolsPanel } from "@/components/DevToolsPanel.tsx";

export function App() {
  const hasCompletedOnboarding = useAppStore((s) => s.hasCompletedOnboarding);

  if (!hasCompletedOnboarding) {
    return (
      <MotionConfig reducedMotion="user">
        <OnboardingFlow />
        <Toaster position="top-center" richColors />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<DashboardPage />} />
            <Route path="transactions" element={<TransactionsPage />} />
            <Route path="insights" element={<InsightsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
        <AddTransaction />
        <Toaster position="top-center" richColors />
        <DevToolsPanel />
      </BrowserRouter>
    </MotionConfig>
  );
}

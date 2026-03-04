import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/providers/auth-provider";
import { DevToolsPanel } from './components/DevToolsPanel';
import { QueryProvider } from "@/providers/query-provider";
import { AppLayout } from "@/components/layout/app-layout";
import { MarketingLayout } from "@/components/layout/marketing-layout";
import { AuthGuard } from "@/components/auth/auth-guard";

// Public pages
import LandingPage from "@/pages/landing/landing-page";
import LoginPage from "@/pages/auth/login-page";
import SignupPage from "@/pages/auth/signup-page";
import CallbackPage from "@/pages/auth/callback-page";
import PrivacyPage from "@/pages/legal/privacy-page";
import TermsPage from "@/pages/legal/terms-page";

// Authenticated pages
import { DashboardPage } from "@/pages/dashboard/dashboard-page";
import { CampaignListPage } from "@/pages/dashboard/campaign-list-page";
import { OnboardingPage } from "@/pages/onboarding/onboarding-page";
import NpcGeneratorPage from "@/pages/generators/npc-generator/npc-generator-page";
import EncounterGeneratorPage from "@/pages/generators/encounter-generator/encounter-generator-page";
import LootGeneratorPage from "@/pages/generators/loot-generator/loot-generator-page";
import RecapGeneratorPage from "@/pages/generators/recap-generator/recap-generator-page";
import LibraryPage from "@/pages/library/library-page";
import NpcDetailPage from "@/pages/library/npc-detail";
import EncounterDetailPage from "@/pages/library/encounter-detail";
import LootDetailPage from "@/pages/library/loot-detail";
import RecapDetailPage from "@/pages/library/recap-detail";
import SettingsPage from "@/pages/settings/settings-page";

function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes with marketing layout */}
            <Route element={<MarketingLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
            </Route>

            {/* Auth routes (no layout) */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/auth/callback" element={<CallbackPage />} />

            {/* Protected routes */}
            <Route element={<AuthGuard />}>
              <Route path="/onboarding" element={<OnboardingPage />} />

              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/campaigns" element={<CampaignListPage />} />
                <Route path="/generate/npc" element={<NpcGeneratorPage />} />
                <Route path="/generate/encounter" element={<EncounterGeneratorPage />} />
                <Route path="/generate/loot" element={<LootGeneratorPage />} />
                <Route path="/generate/recap" element={<RecapGeneratorPage />} />
                <Route path="/library" element={<LibraryPage />} />
                <Route path="/library/npcs/:id" element={<NpcDetailPage />} />
                <Route path="/library/encounters/:id" element={<EncounterDetailPage />} />
                <Route path="/library/loot/:id" element={<LootDetailPage />} />
                <Route path="/library/recaps/:id" element={<RecapDetailPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>
            </Route>
          </Routes>
        <DevToolsPanel />
        </BrowserRouter>
      </AuthProvider>
    </QueryProvider>
  );
}

export default App;

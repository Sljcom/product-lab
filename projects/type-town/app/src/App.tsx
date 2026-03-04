import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/ui/CookieConsent";
import LandingPage from "@/pages/LandingPage";
import RacePage from "@/pages/RacePage";
import PrivacyPage from "@/pages/PrivacyPage";
import NotFoundPage from "@/pages/NotFoundPage";
import DailyChallengePage from "@/features/daily/DailyChallengePage";
import DashboardPage from "@/features/dashboard/DashboardPage";
import LeaderboardPage from "@/features/leaderboard/LeaderboardPage";
import LoginPage from "@/features/auth/LoginPage";
import SignupPage from "@/features/auth/SignupPage";
import SettingsPage from "@/features/settings/SettingsPage";
import UpgradePage from "@/features/upgrade/UpgradePage";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-brand-bg">
        <NavBar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/race" element={<RacePage />} />
            <Route path="/daily" element={<DailyChallengePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/signup" element={<SignupPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/upgrade" element={<UpgradePage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <CookieConsent />
      </div>
    </BrowserRouter>
  );
}

export default App;

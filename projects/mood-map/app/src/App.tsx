import { Routes, Route, Navigate } from "react-router-dom";
import { NavBar } from "@/components/NavBar";
import { CookieConsent } from "@/components/CookieConsent";
import { DevToolsPanel } from "@/components/DevToolsPanel";
import { MapView } from "@/features/map/MapView";
import { HistoryPage } from "@/features/history/HistoryPage";
import { PlacesPage } from "@/features/places/PlacesPage";
import { SettingsPage } from "@/features/settings/SettingsPage";
import { LandingPage } from "@/pages/LandingPage";
import { PrivacyPage } from "@/pages/PrivacyPage";

export function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />

      {/* App routes with nav shell */}
      <Route path="/*" element={<AppShell />} />
    </Routes>
  );
}

function AppShell() {
  return (
    <div className="flex h-screen overflow-hidden bg-bg">
      {/* Desktop sidebar (hidden on mobile) */}
      <div className="hidden md:flex">
        <NavBar layout="desktop" />
      </div>

      {/* Main content area */}
      <main className="flex-1 overflow-auto relative">
        <Routes>
          <Route path="/map" element={<MapView />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/places" element={<PlacesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/map" replace />} />
        </Routes>
      </main>

      {/* Mobile bottom nav (hidden on desktop) */}
      <div className="md:hidden">
        <NavBar layout="mobile" />
      </div>

      {/* GDPR cookie consent banner */}
      <CookieConsent />
      <DevToolsPanel />
    </div>
  );
}

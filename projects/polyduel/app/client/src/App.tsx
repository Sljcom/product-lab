import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { MenuPage } from "./pages/MenuPage";
import { GamePage } from "./pages/GamePage";
import { DailyPage } from "./pages/DailyPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { Header } from "./components/layout/Header";
import { CookieConsent } from "./components/CookieConsent";
import { DevToolsPanel } from "./components/DevToolsPanel";

export function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/play" element={<GamePage />} />
          <Route path="/play/:roomId" element={<GamePage />} />
          <Route path="/daily" element={<DailyPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <CookieConsent />
      <DevToolsPanel />
    </BrowserRouter>
  );
}

import { Routes, Route } from "react-router-dom";
import { Landing } from "./pages/Landing.tsx";
import { Play } from "./pages/Play.tsx";
import { Leaderboard } from "./pages/Leaderboard.tsx";
import { Privacy } from "./pages/Privacy.tsx";
import { NotFound } from "./pages/NotFound.tsx";
import { NavBar } from "./components/NavBar.tsx";
import { Footer } from "./components/Footer.tsx";
import { CookieConsent } from "./components/CookieConsent.tsx";
import { DevToolsPanel } from "./components/DevToolsPanel.tsx";

export function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <NavBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/play" element={<Play />} />
          <Route path="/play/:seed" element={<Play />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CookieConsent />
      <DevToolsPanel />
    </div>
  );
}

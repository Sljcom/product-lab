import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "./components/Layout";
import CookieConsent from "./components/CookieConsent";
import LandingPage from "./features/landing/LandingPage";
import GeneratorPage from "./features/generator/GeneratorPage";
import FeedPage from "./features/community/FeedPage";
import PaletteDetail from "./features/community/PaletteDetail";
import DailyPage from "./features/daily/DailyPage";
import PrivacyPage from "./pages/PrivacyPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/generate" element={<GeneratorPage />} />
          <Route path="/explore" element={<FeedPage />} />
          <Route path="/explore/:id" element={<PaletteDetail />} />
          <Route path="/daily" element={<DailyPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <CookieConsent />
      <Toaster position="bottom-right" />
    </BrowserRouter>
  );
}

export default App;

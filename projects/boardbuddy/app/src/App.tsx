import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthProvider from "@/features/auth/AuthProvider";
import { DevToolsPanel } from './components/DevToolsPanel';
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/CookieConsent";
import LandingPage from "@/features/landing/LandingPage";
import CreateRoomPage from "@/features/room/CreateRoomPage";
import JoinRoomPage from "@/features/room/JoinRoomPage";
import RoomLobby from "@/features/room/RoomLobby";
import GameRoomPage from "@/features/game/GameRoomPage";
import SignInPage from "@/features/auth/SignInPage";
import SignUpPage from "@/features/auth/SignUpPage";
import GameHistoryPage from "@/features/history/GameHistoryPage";
import GameDetailPage from "@/features/history/GameDetailPage";
import StatsPage from "@/features/stats/StatsPage";
import SettingsPage from "@/features/settings/SettingsPage";
import PrivacyPolicyPage from "@/features/settings/PrivacyPolicyPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/create" element={<CreateRoomPage />} />
          <Route path="/join" element={<JoinRoomPage />} />
          <Route path="/join/:code" element={<JoinRoomPage />} />
          <Route path="/room/:code/lobby" element={<RoomLobby />} />
          <Route path="/room/:code" element={<GameRoomPage />} />
          <Route path="/room/:code/results" element={<GameRoomPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/games" element={<GameHistoryPage />} />
          <Route path="/games/:id" element={<GameDetailPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
        </Routes>
        <Footer />
        <CookieConsent />
        <DevToolsPanel />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

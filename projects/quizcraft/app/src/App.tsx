import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthProvider from "@/features/auth/AuthProvider";
import ProtectedRoute from "@/components/ProtectedRoute";
import { DevToolsPanel } from './components/DevToolsPanel';
import CookieConsent from "@/components/CookieConsent";
import LandingPage from "@/features/dashboard/LandingPage";
import SignInPage from "@/features/auth/SignInPage";
import SignUpPage from "@/features/auth/SignUpPage";
import DashboardPage from "@/features/dashboard/DashboardPage";
import CreateQuizPage from "@/features/quiz/CreateQuizPage";
import EditDeckPage from "@/features/quiz/EditDeckPage";
import GameSetupPage from "@/features/game/GameSetupPage";
import GameLobbyPage from "@/features/game/GameLobbyPage";
import GamePlayPage from "@/features/game/GamePlayPage";
import GameResultsPage from "@/features/game/GameResultsPage";
import JoinGamePage from "@/features/game/JoinGamePage";
import BrowsePage from "@/features/browse/BrowsePage";
import QuizDetailPage from "@/features/browse/QuizDetailPage";
import ProfilePage from "@/features/profile/ProfilePage";
import SettingsPage from "@/features/profile/SettingsPage";
import PrivacyPolicyPage from "@/features/privacy/PrivacyPolicyPage";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/join" element={<JoinGamePage />} />
          <Route path="/join/:code" element={<JoinGamePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/quiz/:id" element={<QuizDetailPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />

          <Route path="/game/:gameId/lobby" element={<GameLobbyPage />} />
          <Route path="/game/:gameId/play" element={<GamePlayPage />} />
          <Route path="/game/:gameId/results" element={<GameResultsPage />} />

          <Route
            path="/dashboard"
            element={<ProtectedRoute><DashboardPage /></ProtectedRoute>}
          />
          <Route
            path="/create"
            element={<ProtectedRoute><CreateQuizPage /></ProtectedRoute>}
          />
          <Route
            path="/edit/:deckId"
            element={<ProtectedRoute><EditDeckPage /></ProtectedRoute>}
          />
          <Route
            path="/game/setup/:deckId"
            element={<ProtectedRoute><GameSetupPage /></ProtectedRoute>}
          />
          <Route
            path="/profile"
            element={<ProtectedRoute><ProfilePage /></ProtectedRoute>}
          />
          <Route
            path="/settings"
            element={<ProtectedRoute><SettingsPage /></ProtectedRoute>}
          />
        </Routes>
        <CookieConsent />
        <DevToolsPanel />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import AuthModal from "@/features/auth/AuthModal";
import Skeleton from "@/components/ui/Skeleton";
import { useAuthStore } from "@/stores/auth-store";
import { getCurrentUser, onAuthStateChange } from "@/lib/auth";

// Lazy-loaded pages for code splitting
const LandingPage = lazy(() => import("@/features/marketing/LandingPage"));
const EditorPage = lazy(() => import("@/features/editor/EditorPage"));
const FeedPage = lazy(() => import("@/features/feed/FeedPage"));
const JamBrowserPage = lazy(() => import("@/features/jam/JamBrowserPage"));
const ChallengePage = lazy(() => import("@/features/challenges/ChallengePage"));
const MyBeatsPage = lazy(() => import("@/features/profile/MyBeatsPage"));
const PricingPage = lazy(() => import("@/features/marketing/PricingPage"));
const PrivacyPage = lazy(() => import("@/features/marketing/PrivacyPage"));
const TermsPage = lazy(() => import("@/features/marketing/TermsPage"));
const NotFoundPage = lazy(() => import("@/features/marketing/NotFoundPage"));

function PageLoader() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-16 w-full" />
    </div>
  );
}

function App() {
  const { setUser, setLoading } = useAuthStore();

  useEffect(() => {
    getCurrentUser()
      .then((user) => setUser(user))
      .catch(() => setLoading(false));

    const unsubscribe = onAuthStateChange((user) => setUser(user));
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [setUser, setLoading]);

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/make" element={<EditorPage />} />
            <Route path="/explore" element={<FeedPage />} />
            <Route path="/jam" element={<JamBrowserPage />} />
            <Route path="/challenges" element={<ChallengePage />} />
            <Route path="/my-beats" element={<MyBeatsPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
      <AuthModal />
    </BrowserRouter>
  );
}

export default App;

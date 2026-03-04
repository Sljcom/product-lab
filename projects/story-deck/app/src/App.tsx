import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { supabase, DEMO_MODE } from "@/lib/supabase";
import { useAuthStore } from "@/stores/useAuthStore";
import AppLayout from "@/components/layout/AppLayout";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import LandingPage from "@/pages/LandingPage";
import NotFoundPage from "@/pages/NotFoundPage";
import UpgradePage from "@/pages/UpgradePage";
import PrivacyPage from "@/pages/PrivacyPage";
import LoginPage from "@/features/auth/LoginPage";
import SignupPage from "@/features/auth/SignupPage";
import StoriesPage from "@/features/stories/StoriesPage";
import EditorPage from "@/features/editor/EditorPage";
import { PreviewPage, ReadPage } from "@/features/preview/PreviewPage";
import SettingsPage from "@/features/settings/SettingsPage";
import PDFExportPage from "@/features/pdf/PDFExportPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

function AuthListener() {
  const { setUser, setSession, setProfile, setLoading } = useAuthStore();

  useEffect(() => {
    if (DEMO_MODE) {
      // In demo mode, simulate a logged-in user
      setUser({
        id: "demo-user",
        email: "demo@example.com",
        app_metadata: {},
        user_metadata: {},
        aud: "authenticated",
        created_at: new Date().toISOString(),
      } as Parameters<typeof setUser>[0]);
      setSession(null);
      setProfile({
        id: "demo-user",
        display_name: "Demo Parent",
        avatar_url: null,
        subscription_tier: "free",
        story_count: 2,
        created_at: new Date().toISOString(),
      });
      setLoading(false);
      return;
    }

    // Real Supabase auth listener
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);

      if (session?.user) {
        void fetchProfile(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          void fetchProfile(session.user.id);
        } else {
          setProfile(null);
        }
      }
    );

    return () => subscription.unsubscribe();

    async function fetchProfile(userId: string) {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();
      if (data) setProfile(data as Parameters<typeof setProfile>[0]);
    }
  }, [setUser, setSession, setProfile, setLoading]);

  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthListener />
        <Routes>
          {/* Public routes */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/upgrade" element={<UpgradePage />} />
          </Route>

          {/* Public story read view — no nav chrome */}
          <Route path="/read/:slug" element={<ReadPage />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/stories" element={<StoriesPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            {/* Editor — full-screen, no footer */}
            <Route path="/editor/:storyId" element={<EditorPage />} />
            <Route path="/editor/:storyId/preview" element={<PreviewPage />} />
            <Route path="/editor/:storyId/export" element={<PDFExportPage />} />
          </Route>

          {/* Catch-all */}
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

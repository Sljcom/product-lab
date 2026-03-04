import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";

import { supabase, isDemoMode } from "@/lib/supabase";
import { useAuthStore } from "@/stores/useAuthStore";

import AppLayout from "@/components/layout/AppLayout";
import ProtectedRoute from "@/features/auth/ProtectedRoute";
import CookieConsent from "@/components/ui/CookieConsent";

import LandingPage from "@/features/landing/LandingPage";
import MixerPage from "@/features/mixer/MixerPage";
import ExplorePage from "@/features/community/ExplorePage";
import ShelfPage from "@/features/community/ShelfPage";
import DashboardPage from "@/features/dashboard/DashboardPage";
import LoginPage from "@/features/auth/LoginPage";
import SignupPage from "@/features/auth/SignupPage";
import UpgradePage from "@/features/upgrade/UpgradePage";
import PrivacyPage from "@/features/privacy/PrivacyPage";
import NotFoundPage from "@/features/NotFoundPage";

import DevToolsPanel from "@/components/DevToolsPanel";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setPlan, setLoading } = useAuthStore();

  useEffect(() => {
    if (isDemoMode) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email ?? "",
          username: session.user.user_metadata?.username ?? session.user.email?.split("@")[0] ?? "user",
          displayName: session.user.user_metadata?.display_name ?? null,
          createdAt: session.user.created_at,
        });
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email ?? "",
          username: session.user.user_metadata?.username ?? session.user.email?.split("@")[0] ?? "user",
          displayName: session.user.user_metadata?.display_name ?? null,
          createdAt: session.user.created_at,
        });
        // Fetch plan from profiles table
        supabase
          .from("profiles")
          .select("plan")
          .eq("id", session.user.id)
          .single()
          .then(({ data }) => {
            if (data?.plan) setPlan(data.plan as "free" | "pro");
          });
      } else {
        setUser(null);
        setPlan("free");
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [setUser, setPlan, setLoading]);

  return <>{children}</>;
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthProvider>
            <AnimatePresence mode="wait">
              <Routes>
                {/* Public routes */}
                <Route element={<AppLayout />}>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/mixer" element={<MixerPage />} />
                  <Route path="/explore" element={<ExplorePage />} />
                  <Route path="/shelf/:slug" element={<ShelfPage />} />
                  <Route path="/upgrade" element={<UpgradePage />} />
                  <Route path="/privacy" element={<PrivacyPage />} />

                  {/* Protected routes */}
                  <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<DashboardPage />} />
                  </Route>

                  {/* Auth routes */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />

                  {/* 404 */}
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </AnimatePresence>
            <CookieConsent />
            <DevToolsPanel />
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;

import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import Layout from "@/components/layout/Layout";
import PageSkeleton from "@/components/ui/PageSkeleton";

// Eager-load the mixer — it's the core experience
import MixerPage from "@/pages/MixerPage";

// Lazy-load secondary pages for smaller initial bundle
const LandingPage = lazy(() => import("@/pages/LandingPage"));
const StatsPage = lazy(() => import("@/pages/StatsPage"));
const DataPage = lazy(() => import("@/pages/DataPage"));
const PrivacyPage = lazy(() => import("@/pages/PrivacyPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

function App() {
  const { themeMode, toggleTheme } = useTheme();
  useDocumentTitle();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<PageSkeleton />}>
          <Routes>
            <Route element={<Layout themeMode={themeMode} onToggleTheme={toggleTheme} />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/mix" element={<MixerPage />} />
              <Route path="/stats" element={<StatsPage />} />
              <Route path="/data" element={<DataPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;

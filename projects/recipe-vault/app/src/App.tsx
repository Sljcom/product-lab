import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { initDB } from '@/lib/db';
import { Skeleton } from '@/components/ui/Skeleton';

/* ─── Layout shell (eagerly loaded — always needed) ─── */
import { AppShell } from '@/components/layout/AppShell';

/* ─── Global overlays (eagerly loaded — always needed) ─── */
import { CookieConsent } from '@/components/ui/CookieConsent';

/* ─── Lazy-loaded pages ─── */
const LandingPage = lazy(() =>
  import('@/pages/LandingPage').then((m) => ({ default: m.LandingPage })),
);
const PrivacyPage = lazy(() =>
  import('@/pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const LoginPage = lazy(() =>
  import('@/features/auth/LoginPage').then((m) => ({ default: m.LoginPage })),
);
const SignupPage = lazy(() =>
  import('@/features/auth/SignupPage').then((m) => ({ default: m.SignupPage })),
);
const RecipeLibrary = lazy(() =>
  import('@/features/recipes/RecipeLibrary').then((m) => ({ default: m.RecipeLibrary })),
);
const RecipeForm = lazy(() =>
  import('@/features/recipes/RecipeForm').then((m) => ({ default: m.RecipeForm })),
);
const RecipeDetail = lazy(() =>
  import('@/features/recipes/RecipeDetail').then((m) => ({ default: m.RecipeDetail })),
);
const MealCalendar = lazy(() =>
  import('@/features/mealplan/MealCalendar').then((m) => ({ default: m.MealCalendar })),
);
const GroceryPage = lazy(() =>
  import('@/features/grocery/GroceryPage').then((m) => ({ default: m.GroceryPage })),
);
const SettingsPage = lazy(() =>
  import('@/features/settings/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);
const UpgradePage = lazy(() =>
  import('@/features/upgrade/UpgradePage').then((m) => ({ default: m.UpgradePage })),
);

function PageSkeleton() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <Skeleton className="h-8 w-48" />
      <div className="space-y-3">
        <Skeleton className="h-5 w-full max-w-md" />
        <Skeleton className="h-5 w-3/4 max-w-sm" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-40 w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-accent mx-auto mb-4" />
        <p className="text-brand-text-secondary">Loading...</p>
      </div>
    </div>
  );
}

export function App() {
  const { setLoading, isLoading } = useAuthStore();

  useEffect(() => {
    initDB().then(() => {
      setLoading(false);
    });
  }, [setLoading]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <BrowserRouter>
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          {/* Public pages (no AppShell) */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/signup" element={<SignupPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />

          {/* App pages (wrapped in AppShell layout which renders its own Outlet) */}
          <Route element={<AppShell />}>
            <Route path="/recipes" element={<RecipeLibrary />} />
            <Route path="/recipes/new" element={<RecipeForm mode="add" />} />
            <Route path="/recipes/:id" element={<RecipeDetail />} />
            <Route path="/recipes/:id/edit" element={<RecipeForm mode="edit" />} />
            <Route path="/planner" element={<MealCalendar />} />
            <Route path="/grocery" element={<GroceryPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/upgrade" element={<UpgradePage />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      {/* Global cookie consent banner */}
      <CookieConsent />
    </BrowserRouter>
  );
}

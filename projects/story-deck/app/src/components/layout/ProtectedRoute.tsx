import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/stores/useAuthStore";
import { DEMO_MODE } from "@/lib/supabase";

function ProtectedRoute() {
  const { user, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-aged border-t-amber-story" />
          <p className="text-sm text-sepia font-sans">Loading your stories...</p>
        </div>
      </div>
    );
  }

  if (!user && !DEMO_MODE) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;

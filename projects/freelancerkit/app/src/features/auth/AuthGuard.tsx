import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./useAuth";
import Spinner from "@/components/ui/Spinner";

function AuthGuard() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
}

export default AuthGuard;

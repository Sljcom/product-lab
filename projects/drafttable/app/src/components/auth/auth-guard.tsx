import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/stores/auth-store";
import { ROUTES } from "@/lib/constants";

function AuthGuard() {
  const { user, isLoading } = useAuthStore();

  if (isLoading) return null;

  if (!user) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return <Outlet />;
}

export { AuthGuard };
export default AuthGuard;

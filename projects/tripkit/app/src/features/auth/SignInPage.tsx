import { useNavigate, Link } from "react-router-dom";
import { Map } from "lucide-react";
import { useAuth } from "@/core/auth/useAuth";
import { AuthForm } from "./AuthForm";

export function SignInPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  async function handleSignIn(data: { email: string; password: string }) {
    await signIn(data.email, data.password);
    navigate("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-blue-600">
            <Map className="h-8 w-8" />
            <span className="text-2xl font-bold">TripKit</span>
          </Link>
          <h1 className="mt-4 text-xl font-semibold text-gray-900">Welcome back</h1>
          <p className="mt-1 text-sm text-gray-500">Sign in to access your trips</p>
        </div>

        <AuthForm mode="signin" onSubmit={handleSignIn} />

        <p className="text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link to="/signup" className="font-medium text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

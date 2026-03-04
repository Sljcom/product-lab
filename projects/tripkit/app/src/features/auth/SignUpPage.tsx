import { useNavigate, Link } from "react-router-dom";
import { Map } from "lucide-react";
import { useAuth } from "@/core/auth/useAuth";
import { AuthForm } from "./AuthForm";

export function SignUpPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  async function handleSignUp(data: { email: string; password: string; name?: string }) {
    await signUp(data.email, data.password, data.name ?? "");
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
          <h1 className="mt-4 text-xl font-semibold text-gray-900">Create your account</h1>
          <p className="mt-1 text-sm text-gray-500">Start planning your next trip</p>
        </div>

        <AuthForm mode="signup" onSubmit={handleSignUp} />

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link to="/signin" className="font-medium text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

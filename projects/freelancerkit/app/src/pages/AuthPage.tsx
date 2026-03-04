import { Link } from "react-router-dom";
import AuthForm from "@/features/auth/AuthForm";
import { APP_NAME } from "@/lib/constants";

function AuthPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <Link
          to="/"
          className="mb-8 block text-center text-2xl font-bold text-primary-600"
        >
          {APP_NAME}
        </Link>
        <AuthForm />
      </div>
    </div>
  );
}

export default AuthPage;

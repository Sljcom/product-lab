import type { Metadata } from "next";
import { LoginForm } from "./LoginForm";
import { Logo } from "@/components/illustrations/Logo";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to ShipLog with your GitHub account.",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-50 px-4 dark:bg-surface-900">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <Logo size="lg" />
          </div>
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
            Sign in to ShipLog
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Connect your GitHub account to get started.
          </p>
        </div>

        <LoginForm />

        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
          By signing in, you agree to our{" "}
          <a href="/terms" className="underline hover:text-slate-600 dark:hover:text-slate-300">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="/privacy" className="underline hover:text-slate-600 dark:hover:text-slate-300">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </div>
  );
}

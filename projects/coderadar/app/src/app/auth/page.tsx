"use client";

import { useState } from "react";
import Link from "next/link";
import { Github, Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Logo from "@/components/icons/Logo";

export default function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleGitHubSignIn() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl) {
      window.location.href = `${supabaseUrl}/auth/v1/authorize?provider=github&redirect_to=${window.location.origin}/auth/callback`;
    }
  }

  function handleEmailSignIn(e: React.FormEvent) {
    e.preventDefault();
    // Connected to Supabase Auth in production
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-bg px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-3 text-sm text-text-secondary">
            {mode === "signin"
              ? "Sign in to your account"
              : "Create your account"}
          </p>
        </div>

        <div className="rounded-xl border border-surface-border bg-surface-card p-6">
          <button
            onClick={handleGitHubSignIn}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-surface-border bg-surface-elevated px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-surface-border"
          >
            <Github size={18} />
            Sign in with GitHub
          </button>

          <p className="mt-4 text-center text-xs text-text-muted">
            Recommended — enables repo scanning
          </p>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-surface-border" />
            <span className="text-xs text-text-muted">or</span>
            <div className="h-px flex-1 bg-surface-border" />
          </div>

          <form onSubmit={handleEmailSignIn} className="space-y-4">
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              id="password"
              label="Password"
              type="password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button type="submit" className="w-full">
              <Mail size={16} />
              {mode === "signin" ? "Sign In" : "Sign Up"} with Email
            </Button>
          </form>
        </div>

        <p className="mt-4 text-center text-xs text-text-muted">
          {mode === "signin" ? (
            <>
              Don&apos;t have an account?{" "}
              <button
                onClick={() => setMode("signup")}
                className="text-radar-400 hover:underline"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setMode("signin")}
                className="text-radar-400 hover:underline"
              >
                Sign in
              </button>
            </>
          )}
        </p>

        <p className="mt-4 text-center text-xs text-text-muted">
          By signing up, you agree to our{" "}
          <Link href="/terms" className="underline hover:text-text-secondary">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-text-secondary">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

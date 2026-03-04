import { useState } from "react";
import { Link } from "react-router-dom";
import { Swords } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}${ROUTES.authCallback}`,
      },
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <div className="mb-6 flex flex-col items-center gap-2">
          <Swords className="size-10 text-brand-600" />
          <h1 className="text-2xl font-bold text-surface-900">Welcome back</h1>
          <p className="text-sm text-surface-500">
            Sign in to your DraftTable account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="dm@example.com"
            required
          />
          <Input
            label="Password"
            type="password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
            required
          />

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <Button type="submit" loading={loading} className="w-full">
            Sign in
          </Button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-surface-200" />
          <span className="text-xs text-surface-400">OR</span>
          <div className="h-px flex-1 bg-surface-200" />
        </div>

        <Button
          variant="secondary"
          onClick={handleGoogleLogin}
          className="w-full"
        >
          Continue with Google
        </Button>

        <p className="mt-4 text-center text-sm text-surface-500">
          Don&apos;t have an account?{" "}
          <Link
            to={ROUTES.signup}
            className="font-medium text-brand-600 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </Card>
    </div>
  );
}

export default LoginPage;

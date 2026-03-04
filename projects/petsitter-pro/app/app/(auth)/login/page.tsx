"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <Card padding="lg">
      <h1 className="text-2xl font-bold text-warm-900 mb-1">Welcome back</h1>
      <p className="text-sm text-warm-600 mb-6">Sign in to your PetSitter Pro account</p>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <Button type="submit" fullWidth loading={loading} size="lg">
          Sign in
        </Button>
      </form>
      <div className="mt-4 text-center space-y-2">
        <Link href="/reset-password" className="text-sm text-teal hover:underline">
          Forgot password?
        </Link>
        <p className="text-sm text-warm-600">
          No account?{" "}
          <Link href="/signup" className="text-teal font-medium hover:underline">
            Sign up free
          </Link>
        </p>
      </div>
    </Card>
  );
}

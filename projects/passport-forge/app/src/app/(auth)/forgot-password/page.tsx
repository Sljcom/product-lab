"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?type=recovery`,
    });

    if (resetError) {
      setError(resetError.message);
      setLoading(false);
      return;
    }

    setSent(true);
    setLoading(false);
  }

  if (sent) {
    return (
      <Card padding="lg" className="text-center">
        <h1 className="font-serif text-2xl text-ink mb-2">Email sent</h1>
        <p className="text-sm text-slate mb-4">
          If an account with that email exists, we&apos;ve sent password reset
          instructions.
        </p>
        <Link href="/login" className="text-sm text-forge-blue hover:underline">
          Back to login
        </Link>
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <h1 className="font-serif text-2xl text-ink text-center mb-1">
        Reset your password
      </h1>
      <p className="text-sm text-slate text-center mb-6">
        Enter your email and we&apos;ll send you reset instructions.
      </p>

      {error && (
        <div className="mb-4 p-3 rounded-button bg-error-light text-error text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@brand.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" loading={loading} className="w-full">
          Send Reset Link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate">
        <Link href="/login" className="text-forge-blue hover:underline">
          Back to login
        </Link>
      </p>
    </Card>
  );
}

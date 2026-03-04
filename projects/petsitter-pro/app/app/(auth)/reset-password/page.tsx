"use client";

import { useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password/confirm`,
    });
    setSent(true);
    setLoading(false);
  };

  if (sent) {
    return (
      <Card padding="lg">
        <h1 className="text-2xl font-bold text-warm-900 mb-2">Check your email</h1>
        <p className="text-sm text-warm-600 mb-6">
          We sent a password reset link to <strong>{email}</strong>. It will expire in 1 hour.
        </p>
        <Link href="/login" className="text-sm text-teal hover:underline">Back to sign in</Link>
      </Card>
    );
  }

  return (
    <Card padding="lg">
      <h1 className="text-2xl font-bold text-warm-900 mb-1">Reset password</h1>
      <p className="text-sm text-warm-600 mb-6">Enter your email and we&apos;ll send a reset link.</p>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" fullWidth loading={loading}>Send reset link</Button>
      </form>
      <p className="mt-4 text-center text-sm text-warm-600">
        <Link href="/login" className="text-teal hover:underline">Back to sign in</Link>
      </p>
    </Card>
  );
}

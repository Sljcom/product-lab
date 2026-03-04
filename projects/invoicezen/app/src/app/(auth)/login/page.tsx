"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn, signInWithMagicLink } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [useMagicLink, setUseMagicLink] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);
    try {
      if (useMagicLink) {
        const result = await signInWithMagicLink(formData);
        if (result?.error) {
          setError(result.error);
        } else {
          setMagicLinkSent(true);
        }
      } else {
        const result = await signIn(formData);
        if (result?.error) {
          setError(result.error);
        }
      }
    } finally {
      setLoading(false);
    }
  }

  if (magicLinkSent) {
    return (
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
          <Mail className="h-6 w-6 text-primary-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">Check your email</h2>
        <p className="mt-2 text-sm text-gray-500">
          We sent a magic link to your email. Click it to sign in.
        </p>
        <button
          onClick={() => setMagicLinkSent(false)}
          className="mt-4 text-sm text-primary-600 hover:text-primary-700"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900">Welcome back</h2>
      <p className="mt-1 text-sm text-gray-500">
        Sign in to your InvoiceZen account
      </p>

      {error && (
        <div className="mt-4 rounded-lg bg-danger-50 p-3 text-sm text-danger-700">
          {error}
        </div>
      )}

      <form action={handleSubmit} className="mt-6 space-y-4">
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
          autoComplete="email"
        />

        {!useMagicLink && (
          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />
        )}

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : useMagicLink ? (
            <>
              <Mail className="mr-2 h-4 w-4" />
              Send Magic Link
            </>
          ) : (
            <>
              Sign In
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      <button
        onClick={() => {
          setUseMagicLink(!useMagicLink);
          setError(null);
        }}
        className="mt-4 block w-full text-center text-sm text-primary-600 hover:text-primary-700 transition-colors"
      >
        {useMagicLink ? "Use password instead" : "Sign in with magic link"}
      </button>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="font-medium text-primary-600 hover:text-primary-700">
          Start free
        </Link>
      </p>
    </div>
  );
}

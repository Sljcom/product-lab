"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }
    if (data.user) {
      // Create sitter profile
      await supabase.from("sitters").insert({
        id: data.user.id,
        full_name: fullName,
        email,
        plan: "free",
      });
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <Card padding="lg">
      <h1 className="text-2xl font-bold text-warm-900 mb-1">Start for free</h1>
      <p className="text-sm text-warm-600 mb-6">Create your PetSitter Pro account</p>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Full name"
          type="text"
          placeholder="Ashley Martinez"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          autoComplete="name"
        />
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
          placeholder="Min. 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
          hint="At least 8 characters"
        />
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <Button type="submit" fullWidth loading={loading} size="lg">
          Create account
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-warm-600">
        Already have an account?{" "}
        <Link href="/login" className="text-teal font-medium hover:underline">Sign in</Link>
      </p>
      <p className="mt-3 text-center text-xs text-warm-400">
        By signing up, you agree to our{" "}
        <Link href="/terms" className="underline">Terms</Link> and{" "}
        <Link href="/privacy" className="underline">Privacy Policy</Link>.
      </p>
    </Card>
  );
}

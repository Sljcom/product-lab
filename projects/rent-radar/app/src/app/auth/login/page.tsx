'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock } from 'lucide-react';
import { LogoMark } from '@/components/illustrations/Logo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [magicLinkSent, setMagicLinkSent] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.push('/dashboard');
  }

  async function handleMagicLink() {
    if (!email) { setError('Enter your email first'); return; }
    setLoading(true);
    setError('');
    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setLoading(false);
    if (authError) { setError(authError.message); return; }
    setMagicLinkSent(true);
  }

  if (magicLinkSent) {
    return (
      <div className="min-h-screen bg-fog flex items-center justify-center px-4">
        <div className="bg-white rounded-card border border-mist shadow-card p-8 max-w-md w-full text-center">
          <Mail className="size-12 text-radar-blue mx-auto mb-4" />
          <h1 className="font-heading text-h3 text-slate-dark mb-2">Check your email</h1>
          <p className="text-storm">We sent a magic link to <strong>{email}</strong>. Click it to sign in.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-fog flex items-center justify-center px-4">
      <div className="bg-white rounded-card border border-mist shadow-card p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <LogoMark className="h-10 w-auto mx-auto mb-4" />
          <h1 className="font-heading text-h3 text-slate-dark mb-1">Welcome back</h1>
          <p className="text-sm text-haze">Sign in to your RentRadar account</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-rose-wash rounded-card text-sm text-eviction-red border border-eviction-red/20">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            leftIcon={<Mail className="size-4" />}
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Your password"
            leftIcon={<Lock className="size-4" />}
            required
          />

          <Button type="submit" variant="primary" loading={loading} className="w-full mt-2">
            Sign in
          </Button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="flex-1 h-px bg-mist" />
          <span className="text-xs text-haze">or</span>
          <div className="flex-1 h-px bg-mist" />
        </div>

        <Button variant="secondary" onClick={handleMagicLink} loading={loading} className="w-full">
          Send magic link
        </Button>

        <p className="text-center text-sm text-haze mt-6">
          No account?{' '}
          <Link href="/auth/signup" className="text-radar-blue hover:text-deep-radar font-semibold transition-colors">
            Create one free
          </Link>
        </p>
      </div>
    </div>
  );
}

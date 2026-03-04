'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock } from 'lucide-react';
import { LogoMark } from '@/components/illustrations/Logo';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { createClient } from '@/lib/supabase/client';

export default function SignupPage() {
  const supabase = createClient();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accountType, setAccountType] = useState<'renter' | 'landlord'>('renter');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    setLoading(true);
    setError('');

    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { account_type: accountType },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    setLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setSuccess(true);
  }

  if (success) {
    return (
      <div className="min-h-screen bg-fog flex items-center justify-center px-4">
        <div className="bg-white rounded-card border border-mist shadow-card p-8 max-w-md w-full text-center">
          <Mail className="size-12 text-verified-green mx-auto mb-4" />
          <h1 className="font-heading text-h3 text-slate-dark mb-2">Verify your email</h1>
          <p className="text-storm">We sent a confirmation link to <strong>{email}</strong>. Click it to activate your account.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-fog flex items-center justify-center px-4">
      <div className="bg-white rounded-card border border-mist shadow-card p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <LogoMark className="h-10 w-auto mx-auto mb-4" />
          <h1 className="font-heading text-h3 text-slate-dark mb-1">Create your account</h1>
          <p className="text-sm text-haze">Free forever — no credit card required</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-rose-wash rounded-card text-sm text-eviction-red border border-eviction-red/20">
            {error}
          </div>
        )}

        {/* Account type selector */}
        <div className="flex gap-3 mb-5">
          {(['renter', 'landlord'] as const).map(type => (
            <button
              key={type}
              type="button"
              onClick={() => setAccountType(type)}
              className={`flex-1 py-2.5 rounded-btn border font-heading font-semibold text-sm transition-all ${
                accountType === type
                  ? 'bg-radar-blue text-white border-radar-blue'
                  : 'bg-white text-storm border-mist hover:border-radar-blue'
              }`}
            >
              {type === 'renter' ? 'Renter' : 'Landlord'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSignup} className="flex flex-col gap-4">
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
            placeholder="At least 8 characters"
            leftIcon={<Lock className="size-4" />}
            hint="Min. 8 characters"
            required
          />

          <Button type="submit" variant="primary" loading={loading} className="w-full mt-2">
            Create account
          </Button>
        </form>

        <p className="text-center text-xs text-haze mt-4">
          By signing up, you agree to our{' '}
          <Link href="/privacy" className="text-radar-blue hover:underline">Privacy Policy</Link>
        </p>

        <p className="text-center text-sm text-haze mt-4">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-radar-blue hover:text-deep-radar font-semibold transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema, type SignupFormData } from '@/lib/validations';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { generateUsername } from '@/lib/utils';

export function SignupForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      username: generateUsername(),
    },
  });

  async function onSubmit(data: SignupFormData) {
    setLoading(true);
    setError(null);

    try {
      if (!data.email) {
        setError('Email is required for account creation');
        return;
      }

      const { error: signUpError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: { username: data.username },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      router.push('/dashboard');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input
        label="Username"
        placeholder="QuietOak42"
        hint="This is all your group members will see — no real name required"
        error={errors.username?.message}
        {...register('username')}
      />
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        hint="For saving your progress across devices"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="Password"
        type="password"
        placeholder="At least 8 characters"
        error={errors.password?.message}
        {...register('password')}
      />

      {error && (
        <div className="p-3 bg-[#E8766A]/10 rounded-xl text-sm text-[#E8766A]" role="alert">
          {error}
        </div>
      )}

      <Button type="submit" fullWidth size="lg" loading={loading}>
        Create account
      </Button>

      <p className="text-xs text-[#7A7F88] text-center">
        By creating an account you agree to our{' '}
        <a href="/privacy" className="text-[#4A7C59] underline underline-offset-2">
          Privacy Policy
        </a>
      </p>
    </form>
  );
}

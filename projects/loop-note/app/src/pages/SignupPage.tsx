import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { LoopNoteLogo } from '@/components/illustrations/LoopNoteLogo'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { supabase, DEMO_MODE } from '@/lib/supabase'
import { toastEmitter } from '@/components/ui/Toast'

const signupSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

type SignupForm = z.infer<typeof signupSchema>

export function SignupPage() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  })

  async function onSubmit(data: SignupForm) {
    if (DEMO_MODE) {
      void navigate('/journal')
      return
    }
    setIsLoading(true)
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    })
    if (error) {
      toastEmitter.show(error.message, 'error')
    } else {
      setSubmitted(true)
    }
    setIsLoading(false)
  }

  if (submitted) {
    return (
      <div className="min-h-dvh flex items-center justify-center p-6" style={{ backgroundColor: '#1A1B2E' }}>
        <div className="w-full max-w-sm flex flex-col items-center gap-6 text-center">
          <LoopNoteLogo size={40} />
          <h1 className="text-2xl font-serif text-cream">Check your inbox</h1>
          <p className="text-sm text-pewter leading-relaxed">
            We've sent a confirmation link to your email. Click it to activate your account.
          </p>
          <Link to="/login">
            <Button variant="secondary">Back to sign in</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-dvh flex items-center justify-center p-6" style={{ backgroundColor: '#1A1B2E' }}>
      <div className="w-full max-w-sm flex flex-col gap-8">
        <div className="flex flex-col items-center gap-3">
          <LoopNoteLogo size={40} />
          <h1 className="text-2xl font-serif text-cream">Start your journal</h1>
          <p className="text-sm text-pewter">Free forever. No credit card needed.</p>
        </div>

        <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email')}
          />
          <Input
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            error={errors.password?.message}
            {...register('password')}
          />
          <Input
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />

          <Button type="submit" isLoading={isLoading} className="w-full mt-2">
            Create account
          </Button>
        </form>

        <p className="text-center text-sm text-pewter">
          Already have an account?{' '}
          <Link to="/login" className="text-lavender hover:text-cream transition-colors">
            Sign in
          </Link>
        </p>

        <p className="text-center text-xs text-pewter leading-relaxed">
          By signing up you agree to our{' '}
          <Link to="/privacy" className="text-lavender hover:underline">Privacy Policy</Link>.
        </p>

        {DEMO_MODE && (
          <div className="bg-haze border border-mist rounded-xl p-4 text-center">
            <p className="text-xs text-pewter">
              Running in demo mode — click Create account to explore the app.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

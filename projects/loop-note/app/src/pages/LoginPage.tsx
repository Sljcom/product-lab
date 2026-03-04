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

const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginForm = z.infer<typeof loginSchema>

export function LoginPage() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit(data: LoginForm) {
    if (DEMO_MODE) {
      void navigate('/journal')
      return
    }
    setIsLoading(true)
    const { error } = await supabase.auth.signInWithPassword(data)
    if (error) {
      toastEmitter.show(error.message, 'error')
    } else {
      void navigate('/journal')
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-dvh flex items-center justify-center p-6" style={{ backgroundColor: '#1A1B2E' }}>
      <div className="w-full max-w-sm flex flex-col gap-8">
        <div className="flex flex-col items-center gap-3">
          <LoopNoteLogo size={40} />
          <h1 className="text-2xl font-serif text-cream">Welcome back</h1>
          <p className="text-sm text-pewter">Sign in to your journal</p>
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
            autoComplete="current-password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />

          <Button type="submit" isLoading={isLoading} className="w-full mt-2">
            Sign in
          </Button>
        </form>

        <p className="text-center text-sm text-pewter">
          Don't have an account?{' '}
          <Link to="/signup" className="text-lavender hover:text-cream transition-colors">
            Sign up free
          </Link>
        </p>

        {DEMO_MODE && (
          <div className="bg-haze border border-mist rounded-xl p-4 text-center">
            <p className="text-xs text-pewter">
              Running in demo mode — click Sign in to explore the app.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

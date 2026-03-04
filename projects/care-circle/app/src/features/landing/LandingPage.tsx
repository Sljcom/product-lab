import { Link } from 'react-router-dom'
import { clsx } from 'clsx'
import { motion } from 'framer-motion'
import { Pill, Activity, Calendar, CheckSquare, Shield, Users } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/Button'

const FEATURES = [
  {
    icon: Pill,
    title: 'Medication Tracking',
    description: 'Log every dose with who gave it and when. Never wonder "did anyone give Mom her pills?" again.',
    color: 'bg-teal-50 text-teal-600',
  },
  {
    icon: Activity,
    title: 'Activity Feed',
    description: 'A shared timeline of everything happening — medications, notes, appointments, tasks — all in one place.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Calendar,
    title: 'Shared Calendar',
    description: 'Doctor visits, therapy sessions, pharmacy pickups — everyone sees what\'s coming up.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: CheckSquare,
    title: 'Task Delegation',
    description: 'Create tasks, assign to family members, or leave them open for anyone to claim.',
    color: 'bg-purple-50 text-purple-600',
  },
] as const

export function LandingPage() {
  return (
    <div className="min-h-screen bg-paper">
      {/* Header */}
      <header className="border-b border-stone-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Logo size="md" />
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="font-heading text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            Coordinate your loved one&apos;s{' '}
            <span className="text-teal-600">care, together</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-500 sm:text-xl">
            A shared family dashboard for medication tracking, daily updates, appointments, and task delegation.
            So everyone stays informed and nothing falls through the cracks.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link to="/signup">
              <Button size="lg">Get Started Free</Button>
            </Link>
            <p className="text-sm text-stone-400">No credit card required</p>
          </div>
        </motion.div>

        {/* Hero illustration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 flex justify-center"
        >
          <svg width="400" height="240" viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-md" aria-hidden="true">
            {/* Background circle */}
            <circle cx="200" cy="120" r="100" fill="#F0FDFA" stroke="#CCFBF1" strokeWidth="2" />
            {/* Dotted connection circle */}
            <circle cx="200" cy="120" r="70" stroke="#0D9488" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.4" />
            {/* Person 1 (top) */}
            <circle cx="200" cy="50" r="16" fill="#0D9488" opacity="0.9" />
            <circle cx="200" cy="44" r="6" fill="white" />
            <path d="M191 56c0-5 4-9 9-9s9 4 9 9" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Person 2 (bottom-left) */}
            <circle cx="140" cy="170" r="16" fill="#115E59" opacity="0.9" />
            <circle cx="140" cy="164" r="6" fill="white" />
            <path d="M131 176c0-5 4-9 9-9s9 4 9 9" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Person 3 (bottom-right) */}
            <circle cx="260" cy="170" r="16" fill="#D97706" opacity="0.9" />
            <circle cx="260" cy="164" r="6" fill="white" />
            <path d="M251 176c0-5 4-9 9-9s9 4 9 9" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Connection lines */}
            <line x1="200" y1="66" x2="140" y2="154" stroke="#0D9488" strokeWidth="1.5" opacity="0.3" />
            <line x1="200" y1="66" x2="260" y2="154" stroke="#0D9488" strokeWidth="1.5" opacity="0.3" />
            <line x1="156" y1="170" x2="244" y2="170" stroke="#0D9488" strokeWidth="1.5" opacity="0.3" />
            {/* Heart in center */}
            <path d="M200 128c-3-6-10-8-14-4s-3 10 0 14l14 12 14-12c3-4 4-10 0-14s-11-2-14 4z" fill="#E11D48" opacity="0.2" />
          </svg>
        </motion.div>
      </section>

      {/* Features */}
      <section className="border-t border-stone-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
            Everything your family needs
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-stone-500">
            Simple tools designed for families coordinating care — not hospital software.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-xl border border-stone-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div className={clsx('inline-flex rounded-lg p-2.5', feature.color)}>
                  <feature.icon size={24} />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-stone-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-8 sm:p-12">
            <div className="flex flex-col items-center gap-8 sm:flex-row">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-teal-50 p-3">
                  <Shield size={32} className="text-teal-600" />
                </div>
                <div className="rounded-xl bg-teal-50 p-3">
                  <Users size={32} className="text-teal-600" />
                </div>
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-stone-900">
                  Privacy-first. Family-only access.
                </h3>
                <p className="mt-2 text-stone-500">
                  Your care data is private and only accessible to invited family members.
                  We never sell health data and we never will. GDPR-compliant from day one.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-stone-200 bg-teal-600 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Start coordinating care today
          </h2>
          <p className="mt-3 text-teal-100">
            Free to start. Set up your care circle in under 3 minutes.
          </p>
          <Link to="/signup">
            <Button
              variant="secondary"
              size="lg"
              className="mt-8 bg-white text-teal-700 hover:bg-teal-50 border-0"
            >
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-white py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Logo size="sm" />
            <div className="flex gap-6 text-sm text-stone-500">
              <Link to="/privacy" className="hover:text-stone-700 transition-colors">Privacy Policy</Link>
            </div>
            <p className="text-sm text-stone-400">
              &copy; {new Date().getFullYear()} CareCircle
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}


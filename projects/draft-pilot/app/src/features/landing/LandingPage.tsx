import { Link } from 'react-router-dom'
import { Shield, Zap, BarChart3, Eye, Type, Lock } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { LandingHero } from '@/illustrations/LandingHero'
import { Button } from '@/components/Button'

function FeatureCard({ icon: Icon, title, description }: { icon: typeof Shield; title: string; description: string }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 transition-shadow hover:shadow-md">
      <div className="mb-3 inline-flex rounded-lg bg-ink-50 p-2.5">
        <Icon size={20} className="text-ink-700" />
      </div>
      <h3 className="mb-1.5 text-base font-semibold text-charcoal">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-500">{description}</p>
    </div>
  )
}

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Logo className="h-7" />
        <div className="flex items-center gap-4">
          <Link to="/privacy" className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
            Privacy
          </Link>
          <Link to="/write">
            <Button size="sm">Start Writing</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pb-20 pt-16 text-center">
        <h1 className="mx-auto max-w-2xl font-editor text-4xl font-bold leading-tight text-charcoal sm:text-5xl">
          Write better.{' '}
          <span className="text-ink-700">See your style in real-time.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-500">
          A distraction-free writing coach that shows readability, sentence complexity,
          passive voice, and more — all running locally in your browser.
          Your text never leaves your device.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link to="/write">
            <Button size="lg">Start Writing — Free</Button>
          </Link>
        </div>

        <div className="mt-14 flex justify-center">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
            <LandingHero className="w-full max-w-xl" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-100 bg-slate-50/50 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-3 text-center text-2xl font-bold text-charcoal">
            Style coaching, not grammar checking
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-slate-500">
            DraftPilot analyzes how you write, not what you spell. Every metric updates as you type.
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={BarChart3}
              title="Readability Score"
              description="Flesch-Kincaid grade level and reading ease score. See exactly who can understand your writing."
            />
            <FeatureCard
              icon={Eye}
              title="Sentence Complexity"
              description="Sentences highlighted by difficulty — green for easy, yellow for moderate, red for hard. Spot the problem areas instantly."
            />
            <FeatureCard
              icon={Type}
              title="Passive Voice Detection"
              description="Highlights passive constructions with percentage tracking. Target under 15% for punchy, direct prose."
            />
            <FeatureCard
              icon={Zap}
              title="Adverb Counter"
              description="Counts and highlights adverbs. Fewer adverbs means stronger, more precise writing."
            />
            <FeatureCard
              icon={Lock}
              title="100% Local & Private"
              description="Your text never leaves your browser. Zero cloud processing, zero data collection. Write anything freely."
            />
            <FeatureCard
              icon={Shield}
              title="Free & Open"
              description="No account required. No ads. No tracking. Just open the editor and start writing better."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-xl px-6 text-center">
          <h2 className="mb-3 text-2xl font-bold text-charcoal">Ready to write better?</h2>
          <p className="mb-6 text-slate-500">
            No sign-up. No download. Just start writing.
          </p>
          <Link to="/write">
            <Button size="lg">Open the Editor</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
          <Logo className="h-5" />
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <Link to="/privacy" className="hover:text-slate-600 transition-colors">Privacy Policy</Link>
            <span>Your text never leaves your browser.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

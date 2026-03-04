import { Link } from 'react-router-dom'
import { Mic, BarChart2, Shield, Zap, CheckCircle } from 'lucide-react'
import { LoopNoteLogo } from '@/components/illustrations/LoopNoteLogo'
import { HeroIllustration } from '@/components/illustrations/HeroIllustration'
import { Button } from '@/components/ui/Button'

interface FeatureProps {
  icon: React.ReactNode
  title: string
  description: string
}

function FeatureCard({ icon, title, description }: FeatureProps) {
  return (
    <div className="bg-twilight border border-mist rounded-xl p-5 flex flex-col gap-3">
      <div className="w-10 h-10 rounded-lg bg-violet/10 flex items-center justify-center text-violet">
        {icon}
      </div>
      <h3 className="text-base font-serif text-cream">{title}</h3>
      <p className="text-sm text-pewter leading-relaxed">{description}</p>
    </div>
  )
}

const features: FeatureProps[] = [
  {
    icon: <Mic size={20} strokeWidth={1.5} />,
    title: 'Voice-first journaling',
    description: 'Speak for 60 seconds. Your words transcribe in real-time — no typing, no friction, no excuses.',
  },
  {
    icon: <BarChart2 size={20} strokeWidth={1.5} />,
    title: 'Mood pattern visualization',
    description: 'A color-coded calendar shows your emotional patterns at a glance. See trends you\'d never notice day-to-day.',
  },
  {
    icon: <Shield size={20} strokeWidth={1.5} />,
    title: 'Privacy-first by design',
    description: 'Your voice never leaves your browser. Only the text transcript is stored — and only if you want.',
  },
  {
    icon: <Zap size={20} strokeWidth={1.5} />,
    title: 'Free forever core',
    description: 'Unlimited voice entries with mood tracking — free, always. Pro unlocks advanced charts and exports.',
  },
]

export function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: '#1A1B2E' }}>
      {/* Navigation */}
      <header className="flex items-center justify-between px-6 py-4 max-w-5xl mx-auto w-full">
        <LoopNoteLogo size={32} withText />
        <nav className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">Sign in</Button>
          </Link>
          <Link to="/signup">
            <Button variant="primary" size="sm">Get started free</Button>
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 pt-12 pb-20 gap-8 max-w-3xl mx-auto">
        <div className="flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet/10 border border-violet/20 text-xs text-lavender self-center">
            <Mic size={12} strokeWidth={1.5} />
            Web Speech API — your voice never leaves your browser
          </div>
          <h1
            className="text-5xl sm:text-6xl text-cream leading-tight"
            style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
          >
            Speak your day.
            <br />
            <span style={{ color: '#8B5CF6' }}>See your mood.</span>
          </h1>
          <p className="text-lg text-pewter max-w-xl mx-auto leading-relaxed">
            LoopNote turns 60 seconds of speaking into a beautiful journal entry — then shows you the emotional patterns you'd never spot writing manually.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <Link to="/signup">
            <Button variant="primary" size="lg">Start for free</Button>
          </Link>
          <Link to="/journal">
            <Button variant="secondary" size="lg">Try the demo</Button>
          </Link>
        </div>

        {/* Hero illustration */}
        <div className="w-full max-w-lg mx-auto">
          <HeroIllustration />
        </div>

        <p className="text-xs text-pewter">No app download. No credit card. Works in Chrome, Edge, and Safari.</p>
      </section>

      {/* Features */}
      <section className="px-6 py-16 max-w-5xl mx-auto w-full">
        <h2
          className="text-3xl text-cream text-center mb-10"
          style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
        >
          A journal that listens
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-16 max-w-3xl mx-auto w-full">
        <h2
          className="text-3xl text-cream text-center mb-10"
          style={{ fontFamily: '"Instrument Serif", Georgia, serif' }}
        >
          Simple, honest pricing
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {/* Free */}
          <div className="bg-twilight border border-mist rounded-2xl p-6 flex flex-col gap-4">
            <div>
              <p className="text-sm text-pewter mb-1">Free, forever</p>
              <p className="text-4xl font-serif text-cream">$0</p>
            </div>
            <ul className="flex flex-col gap-2">
              {['Unlimited voice entries', 'Real-time transcription', '30-day mood calendar', 'Streak tracking', 'JSON data export'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-cream">
                  <CheckCircle size={14} className="text-mood-5 shrink-0" style={{ color: '#10B981' }} />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/signup" className="mt-auto">
              <Button variant="secondary" className="w-full">Get started</Button>
            </Link>
          </div>

          {/* Pro */}
          <div className="bg-twilight border-2 border-violet rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden">
            <div
              className="absolute top-0 right-0 text-xs font-medium px-3 py-1 rounded-bl-xl"
              style={{ background: '#8B5CF6', color: '#F5F0E8' }}
            >
              Most popular
            </div>
            <div>
              <p className="text-sm text-pewter mb-1">Pro</p>
              <p className="text-4xl font-serif text-cream">$3.99<span className="text-lg text-pewter">/mo</span></p>
            </div>
            <ul className="flex flex-col gap-2">
              {['Everything in Free', 'Mood trend line chart', 'Word cloud from entries', 'Pattern insights', 'PDF & TXT export', 'Custom themes'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-cream">
                  <CheckCircle size={14} style={{ color: '#8B5CF6' }} className="shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/signup" className="mt-auto">
              <Button variant="primary" className="w-full">Start free trial</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-mist px-6 py-8 flex items-center justify-between max-w-5xl mx-auto w-full">
        <LoopNoteLogo size={24} withText />
        <nav className="flex gap-4">
          <Link to="/privacy" className="text-xs text-pewter hover:text-cream transition-colors">Privacy</Link>
        </nav>
      </footer>
    </div>
  )
}

import Link from 'next/link';
import { Logo } from '@/illustrations/Logo';
import { HeroIllustration } from '@/illustrations/HeroIllustration';
import { Users, Award, AlertCircle, Flame, CheckSquare, Shield } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-[#E8E4DE]">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-[#7A7F88] hover:text-[#2D3142] transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center h-9 px-4 rounded-xl bg-[#4A7C59] text-white text-sm font-medium hover:bg-[#5E9970] transition-colors"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-16 pb-20 md:pt-24 text-center">
        <div className="flex justify-center mb-8">
          <HeroIllustration className="w-64 h-52 md:w-80 md:h-64" />
        </div>

        <h1
          className="text-4xl md:text-6xl font-light text-[#2D3142] mb-6 tracking-tight"
          style={{ fontFamily: 'Fraunces, Georgia, serif' }}
        >
          Quit anything,
          <br />
          <span className="text-[#4A7C59]">together.</span>
        </h1>

        <p className="text-lg text-[#7A7F88] max-w-2xl mx-auto mb-10 leading-relaxed">
          Private, judgment-free peer support for quitting smoking, social media,
          sugar, alcohol, or anything else. Small groups, real accountability,
          zero stigma.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-[#4A7C59] text-white font-medium hover:bg-[#5E9970] transition-colors shadow-sm"
          >
            Start free
          </Link>
          <Link
            href="/groups"
            className="inline-flex items-center justify-center h-12 px-8 rounded-xl border border-[#E8E4DE] bg-white text-[#2D3142] font-medium hover:bg-[#FAF7F2] transition-colors"
          >
            Browse groups
          </Link>
        </div>

        <p className="text-xs text-[#7A7F88] mt-4">
          No real name required. Start anonymously in seconds.
        </p>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <h2
          className="text-2xl font-medium text-center text-[#2D3142] mb-12"
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          Everything you need to quit for good
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Flame,
              title: 'Streak tracking',
              desc: 'Count every day you stay free. Slip without shame — your journey is never erased.',
              color: '#F5C842',
            },
            {
              icon: Users,
              title: 'Small peer groups',
              desc: 'Join a group of 5-10 people quitting the same thing. Intimate, not a broadcast feed.',
              color: '#4A7C59',
            },
            {
              icon: CheckSquare,
              title: 'Daily check-ins',
              desc: 'Post a quick update to your group every day. They respond. You feel less alone.',
              color: '#6B9FCC',
            },
            {
              icon: AlertCircle,
              title: 'Crisis button',
              desc: "One tap sends an 'I'm struggling' alert to your group. Available 24/7.",
              color: '#E8766A',
            },
            {
              icon: Award,
              title: 'Milestone badges',
              desc: 'Celebrate 1 day, 1 week, 30 days, and more. Every milestone is earned, not given.',
              color: '#F5C842',
            },
            {
              icon: Shield,
              title: 'Private by design',
              desc: 'Username only. No real name, no social profile, no public leaderboards. Just support.',
              color: '#9B89C4',
            },
          ].map(({ icon: Icon, title, desc, color }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-[#E8E4DE] p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${color}20` }}
              >
                <Icon size={20} style={{ color }} aria-hidden="true" />
              </div>
              <h3
                className="text-base font-medium text-[#2D3142] mb-2"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                {title}
              </h3>
              <p className="text-sm text-[#7A7F88] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What can you quit */}
      <section className="bg-white border-y border-[#E8E4DE] py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-2xl font-medium text-[#2D3142] mb-4"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            Quit anything
          </h2>
          <p className="text-[#7A7F88] mb-8">
            QuitBuddy isn&apos;t just for addiction. It&apos;s for any habit you want to
            leave behind.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'Smoking',
              'Vaping',
              'Alcohol',
              'Social media',
              'Sugar',
              'Gambling',
              'Caffeine',
              'Nail biting',
              'Online shopping',
              'Gaming',
              'Junk food',
              'Procrastination',
            ].map((habit) => (
              <span
                key={habit}
                className="px-3 py-1.5 bg-[#FAF7F2] border border-[#E8E4DE] rounded-full text-sm text-[#2D3142]"
              >
                {habit}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2
          className="text-3xl font-light text-[#2D3142] mb-4"
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          You don&apos;t have to do this alone.
        </h2>
        <p className="text-[#7A7F88] mb-8">
          Join thousands of people quietly supporting each other — one day at a
          time.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center justify-center h-12 px-10 rounded-xl bg-[#4A7C59] text-white font-medium hover:bg-[#5E9970] transition-colors shadow-sm"
        >
          Start for free
        </Link>
        <p className="text-xs text-[#7A7F88] mt-4">
          No credit card. No real name. No pressure.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E8E4DE] py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <nav className="flex gap-6 text-sm text-[#7A7F88]">
            <Link href="/privacy" className="hover:text-[#2D3142] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/upgrade" className="hover:text-[#2D3142] transition-colors">
              Pro
            </Link>
          </nav>
          <p className="text-xs text-[#7A7F88]">
            QuitBuddy provides peer support, not clinical care.
          </p>
        </div>
      </footer>
    </div>
  );
}

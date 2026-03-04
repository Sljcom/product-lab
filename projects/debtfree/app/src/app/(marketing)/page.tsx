import Link from 'next/link';
import { Mountain, TrendingDown, Trophy, Shield, ChevronRight, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DebtFree — Climb Your Way to Financial Freedom',
  description:
    'The privacy-first debt payoff tracker with motivational milestones. Choose snowball or avalanche, track progress, earn badges, and become debt-free.',
  openGraph: {
    title: 'DebtFree — Climb Your Way to Financial Freedom',
    description: 'The privacy-first debt payoff tracker with motivational milestones.',
    type: 'website',
  },
};

const features = [
  {
    icon: TrendingDown,
    title: 'Strategy Engine',
    description:
      'Compare snowball vs avalanche strategies side-by-side. See exactly how much interest you save and when you become debt-free.',
  },
  {
    icon: Mountain,
    title: 'Progress Tracking',
    description:
      'Watch your mountain climber ascend toward the summit as your debt shrinks. Visual motivation that keeps you going.',
  },
  {
    icon: Trophy,
    title: 'Celebrations',
    description:
      'Earn badges and confetti at every milestone. From your first payment to total debt freedom, every win is celebrated.',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description:
      'No bank connections. No data selling. No tracking without consent. Your financial data stays yours, always.',
  },
];

const steps = [
  {
    number: '1',
    title: 'Add Your Debts',
    description: 'Enter your debts manually — credit cards, loans, medical bills. No bank connections needed.',
  },
  {
    number: '2',
    title: 'Choose a Strategy',
    description:
      'Compare snowball (smallest balance first) vs avalanche (highest interest first). See the math behind each approach.',
  },
  {
    number: '3',
    title: 'Track & Celebrate',
    description:
      'Log payments, watch your mountain shrink, and earn badges as you hit milestones on your journey to debt freedom.',
  },
];

export default function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="px-4 py-20 text-center sm:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700">
            <Sparkles className="h-4 w-4" />
            Privacy-first debt tracking
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Climb Your Way to{' '}
            <span className="text-emerald-600">Financial Freedom</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
            See your path to debt-free. Compare payoff strategies. Celebrate every milestone.
            No bank connections. No complexity. Just motivation.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-base font-medium text-white shadow-lg shadow-emerald-200 transition-colors hover:bg-emerald-700"
            >
              Start Free — No Credit Card
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-base font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Mountain Visual Preview */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl bg-gradient-to-b from-sky-100 to-emerald-50 p-8 shadow-xl shadow-emerald-100/50">
          <svg viewBox="0 0 100 60" className="mx-auto h-48 w-full sm:h-64" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="hero-mountain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#059669" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
              <linearGradient id="hero-snow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#e5e7eb" />
              </linearGradient>
            </defs>
            <polygon points="0,55 25,28 50,8 75,25 100,55" fill="url(#hero-mountain)" />
            <polygon points="44,15 50,8 56,15 52,13 48,14" fill="url(#hero-snow)" />
            <path
              d="M 15,52 Q 30,38 38,28 Q 44,20 50,8"
              stroke="#ffffff"
              strokeWidth="0.5"
              strokeDasharray="2 2"
              fill="none"
              opacity="0.6"
            />
            <g transform="translate(48, 3)">
              <line x1="0" y1="0" x2="0" y2="5" stroke="#DC2626" strokeWidth="0.5" />
              <polygon points="0,0 4,1.5 0,3" fill="#DC2626" />
            </g>
            <circle cx="38" cy="28" r="2" fill="#F59E0B" stroke="#ffffff" strokeWidth="0.8" />
            <rect x="0" y="55" width="100" height="5" fill="#059669" opacity="0.3" />
          </svg>
          <p className="mt-4 text-center text-sm text-gray-500">
            Your mountain gets smaller as your debt shrinks
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-gray-50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl">
            Everything you need to crush your debt
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-gray-500">
            Built with simplicity and motivation in mind. No overwhelming dashboards, just what works.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                  <feature.icon className="h-5 w-5 text-emerald-600" />
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl">
            Three steps to debt freedom
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-lg font-bold text-emerald-700">
                  {step.number}
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="bg-gray-50 px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Simple, honest pricing</h2>
          <p className="mt-3 text-gray-500">Start free. Upgrade when you need more. No hidden fees.</p>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                name: 'Free',
                price: '$0',
                period: 'forever',
                features: ['3 debts', 'Strategy comparison', 'Progress tracking', 'Badges'],
              },
              {
                name: 'Pro',
                price: '$2.99',
                period: '/month',
                features: ['Unlimited debts', 'What-if scenarios', 'Custom priority', 'Priority support'],
              },
              {
                name: 'Lifetime',
                price: '$29.99',
                period: 'one-time',
                features: ['Everything in Pro', 'One-time payment', 'Forever access', 'All future features'],
                highlight: true,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-6 ${
                  plan.highlight
                    ? 'border-emerald-300 bg-emerald-50 ring-2 ring-emerald-500'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.highlight && (
                  <span className="mb-3 inline-block rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-medium text-white">
                    Best Value
                  </span>
                )}
                <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                <p className="mt-2">
                  <span className="text-2xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-sm text-gray-500"> {plan.period}</span>
                </p>
                <ul className="mt-4 space-y-2 text-left">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-emerald-500">&check;</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link
            href="/pricing"
            className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            See full pricing details <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Mountain className="mx-auto h-12 w-12 text-emerald-600" />
          <h2 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            Ready to start climbing?
          </h2>
          <p className="mt-3 text-gray-500">
            Join thousands of people taking control of their finances. Your summit is waiting.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3.5 text-base font-medium text-white shadow-lg shadow-emerald-200 transition-colors hover:bg-emerald-700"
          >
            Get Started for Free <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

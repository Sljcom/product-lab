import Link from 'next/link';
import { Check, X } from 'lucide-react';
import { PLAN_FEATURES } from '@/types/user';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Simple, honest pricing for DebtFree. Start free, upgrade when you need more.',
};

const plans = [
  {
    key: 'free' as const,
    highlight: false,
    cta: 'Start Free',
    href: '/signup',
    excludedFeatures: [
      'Unlimited debts',
      'What-if scenarios',
      'Custom priority ordering',
      'Amortization tables',
      'Export payment schedules',
      'Priority support',
    ],
  },
  {
    key: 'pro-monthly' as const,
    highlight: false,
    cta: 'Go Pro',
    href: '/signup',
    excludedFeatures: [] as string[],
  },
  {
    key: 'pro-lifetime' as const,
    highlight: true,
    cta: 'Get Lifetime',
    href: '/signup',
    badge: 'Most Popular',
    excludedFeatures: [] as string[],
  },
];

export default function PricingPage() {
  return (
    <div className="px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Choose Your Plan
          </h1>
          <p className="mt-3 text-gray-500">
            No hidden fees. Cancel anytime. Or pay once and own it forever.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {plans.map((plan) => {
            const config = PLAN_FEATURES[plan.key];
            return (
              <div
                key={plan.key}
                className={`relative rounded-2xl border-2 p-6 ${
                  plan.highlight
                    ? 'border-emerald-500 bg-emerald-50 shadow-lg shadow-emerald-100'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-0.5 text-xs font-semibold text-white">
                    {plan.badge}
                  </span>
                )}

                <h3 className="text-lg font-bold text-gray-900">{config.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-gray-900">{config.price}</span>
                  <span className="text-sm text-gray-500"> {config.interval}</span>
                </div>

                <ul className="mt-6 space-y-3">
                  {config.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                  {plan.excludedFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-400">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-gray-300" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={`mt-6 block rounded-xl px-4 py-2.5 text-center text-sm font-medium transition-colors ${
                    plan.highlight
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            );
          })}
        </div>

        {/* FAQ */}
        <div className="mx-auto mt-16 max-w-2xl">
          <h2 className="text-center text-xl font-bold text-gray-900">Common Questions</h2>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="font-medium text-gray-900">Can I switch plans later?</dt>
              <dd className="mt-1 text-sm text-gray-500">
                Yes. You can upgrade from Free to Pro at any time. If you choose monthly, you
                can cancel anytime and keep access until the end of your billing period.
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">What happens to my data if I downgrade?</dt>
              <dd className="mt-1 text-sm text-gray-500">
                Your data is never deleted. If you exceed the free plan&apos;s 3-debt limit, you
                can still view all debts but won&apos;t be able to add new ones until you upgrade or
                remove some.
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Is Lifetime really forever?</dt>
              <dd className="mt-1 text-sm text-gray-500">
                Yes. One payment, lifetime access to all Pro features, including any future
                features we add. No recurring charges ever.
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Do you connect to my bank?</dt>
              <dd className="mt-1 text-sm text-gray-500">
                Never. DebtFree is 100% manual entry. We believe in privacy-first design. Your
                financial data stays under your control.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

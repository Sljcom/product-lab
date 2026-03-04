import { useState, useCallback } from 'react';
import {
  Check,
  Lock,
  Sparkles,
  BookOpen,
  CalendarDays,
  ShoppingCart,
  HardDrive,
  Download,
  Cloud,
  Share2,
  Link2,
  Headphones,
} from 'lucide-react';
import clsx from 'clsx';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

type BillingCycle = 'monthly' | 'annual';

interface FeatureRow {
  label: string;
  icon: React.ElementType;
  free: boolean;
  pro: boolean;
  proOnly?: boolean;
}

const features: FeatureRow[] = [
  { label: 'Unlimited recipes', icon: BookOpen, free: true, pro: true },
  { label: 'Meal planning', icon: CalendarDays, free: true, pro: true },
  { label: 'Grocery lists', icon: ShoppingCart, free: true, pro: true },
  { label: 'Local storage', icon: HardDrive, free: true, pro: true },
  { label: 'Export data', icon: Download, free: true, pro: true },
  { label: 'Cloud sync', icon: Cloud, free: false, pro: true, proOnly: true },
  { label: 'Recipe sharing', icon: Share2, free: false, pro: true, proOnly: true },
  { label: 'URL import', icon: Link2, free: false, pro: true, proOnly: true },
  { label: 'Priority support', icon: Headphones, free: false, pro: true, proOnly: true },
];

export function UpgradePage() {
  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleStartPro = useCallback(() => {
    setToastMessage('Coming soon -- Stripe integration is not wired up yet.');
    setTimeout(() => setToastMessage(null), 3500);
  }, []);

  const monthlyPrice = '$3.99';
  const annualPrice = '$29';
  const annualMonthly = '$2.42';

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-brand-accent-light text-brand-accent rounded-full px-4 py-1.5 text-sm font-medium mb-4">
          <Sparkles size={16} />
          RecipeVault Pro
        </div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-brand-text mb-3">
          Unlock the full experience
        </h1>
        <p className="text-brand-text-secondary max-w-lg mx-auto">
          Get cloud sync, recipe sharing, URL import, and priority support.
          Everything in Free, plus the features power users love.
        </p>
      </div>

      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => setBilling('monthly')}
          className={clsx(
            'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            billing === 'monthly'
              ? 'bg-brand-accent text-white'
              : 'bg-brand-elevated text-brand-text-secondary hover:text-brand-text'
          )}
        >
          Monthly
        </button>
        <button
          onClick={() => setBilling('annual')}
          className={clsx(
            'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
            billing === 'annual'
              ? 'bg-brand-accent text-white'
              : 'bg-brand-elevated text-brand-text-secondary hover:text-brand-text'
          )}
        >
          Annual
          <span className="ml-1.5 text-xs opacity-80">Save 39%</span>
        </button>
      </div>

      {/* Pricing cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Free */}
        <Card className="p-6">
          <h3 className="font-serif text-xl font-semibold text-brand-text mb-1">
            Free
          </h3>
          <p className="text-sm text-brand-text-secondary mb-4">
            Everything you need to get started.
          </p>
          <div className="mb-6">
            <span className="text-3xl font-bold text-brand-text">$0</span>
            <span className="text-brand-text-muted text-sm"> / forever</span>
          </div>
          <ul className="space-y-2.5 mb-6">
            {features
              .filter((f) => f.free)
              .map((f) => (
                <li key={f.label} className="flex items-center gap-2.5 text-sm text-brand-text">
                  <Check size={16} className="text-brand-success shrink-0" />
                  {f.label}
                </li>
              ))}
            {features
              .filter((f) => !f.free)
              .map((f) => (
                <li key={f.label} className="flex items-center gap-2.5 text-sm text-brand-text-muted">
                  <Lock size={16} className="shrink-0" />
                  {f.label}
                </li>
              ))}
          </ul>
          <Button variant="secondary" className="w-full" disabled>
            Current Plan
          </Button>
        </Card>

        {/* Pro */}
        <Card className="p-6 border-brand-accent ring-2 ring-brand-accent/20 relative">
          {billing === 'annual' && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-accent text-white text-xs font-bold px-3 py-1 rounded-full">
              Best Value
            </div>
          )}
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-serif text-xl font-semibold text-brand-text">
              Pro
            </h3>
            <Sparkles size={16} className="text-brand-accent" />
          </div>
          <p className="text-sm text-brand-text-secondary mb-4">
            For home cooks who want it all.
          </p>
          <div className="mb-6">
            {billing === 'monthly' ? (
              <>
                <span className="text-3xl font-bold text-brand-text">{monthlyPrice}</span>
                <span className="text-brand-text-muted text-sm"> / month</span>
              </>
            ) : (
              <>
                <span className="text-3xl font-bold text-brand-text">{annualPrice}</span>
                <span className="text-brand-text-muted text-sm"> / year</span>
                <p className="text-xs text-brand-text-muted mt-1">
                  That is {annualMonthly}/mo &mdash; save 39% vs monthly
                </p>
              </>
            )}
          </div>
          <ul className="space-y-2.5 mb-6">
            {features.map((f) => (
              <li
                key={f.label}
                className={clsx(
                  'flex items-center gap-2.5 text-sm',
                  f.proOnly ? 'text-brand-accent font-medium' : 'text-brand-text'
                )}
              >
                <Check
                  size={16}
                  className={clsx(
                    'shrink-0',
                    f.proOnly ? 'text-brand-accent' : 'text-brand-success'
                  )}
                />
                {f.label}
              </li>
            ))}
          </ul>
          <Button className="w-full" onClick={handleStartPro}>
            <Sparkles size={16} />
            Start Pro
          </Button>
        </Card>
      </div>

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-brand-text text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium animate-[fadeIn_0.2s_ease-out]">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

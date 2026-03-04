import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { useSubscription } from '@/hooks/useSubscription';
import { useAuth } from '@/hooks/useAuth';

const FREE_FEATURES = [
  '50 prompts',
  'Instant copy button',
  'Tags & AI model labels',
  'Full-text search (Cmd+K)',
  'No account required',
];

const PRO_FEATURES = [
  'Unlimited prompts',
  'Folder / collection organization',
  'CSV & JSON import',
  'JSON export (data portability)',
  'Public prompt profile',
  'Priority support',
];

export function PricingPage() {
  const { isPro } = useSubscription();
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-pb-bg">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 pt-28 pb-16">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl font-bold text-pb-heading mb-3">Simple, honest pricing</h1>
          <p className="text-pb-muted text-lg">Start free. Upgrade when you need more.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 max-w-2xl w-full">
          {/* Free */}
          <div className="rounded-2xl border border-pb-border bg-pb-surface p-6">
            <div className="mb-6">
              <h2 className="font-heading text-xl font-bold text-pb-heading">Free</h2>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-heading text-4xl font-bold text-pb-heading">$0</span>
                <span className="text-pb-muted">/month</span>
              </div>
              <p className="text-sm text-pb-muted mt-2">Perfect for getting started</p>
            </div>

            <ul className="space-y-2 mb-6">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-pb-body">
                  <Check size={15} className="text-pb-success shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <Link to={user ? '/app' : '/signup'}>
              <Button variant="outline" className="w-full">
                {user ? 'Go to library' : 'Get started free'}
              </Button>
            </Link>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border-2 border-pb-violet bg-pb-surface p-6 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-pb-violet px-3 py-1 text-xs font-medium text-white">
              Most Popular
            </div>

            <div className="mb-6">
              <h2 className="font-heading text-xl font-bold text-pb-heading">Pro</h2>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-heading text-4xl font-bold text-pb-heading">$4</span>
                <span className="text-pb-muted">/month</span>
              </div>
              <p className="text-sm text-pb-muted mt-2">Or $36/year — save 25%</p>
            </div>

            <ul className="space-y-2 mb-6">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-pb-body">
                  <Check size={15} className="text-pb-success shrink-0" />
                  {f}
                </li>
              ))}
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-pb-body font-medium">
                  <Check size={15} className="text-pb-violet shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            {isPro ? (
              <div className="rounded-lg bg-pb-success/10 border border-pb-success/30 px-4 py-3 text-center text-sm text-pb-success font-medium">
                You're on Pro
              </div>
            ) : (
              <Link to={user ? '/app?upgrade=true' : '/signup'}>
                <Button className="w-full" size="md">
                  {user ? 'Upgrade to Pro' : 'Start with Pro'}
                </Button>
              </Link>
            )}
          </div>
        </div>

        <p className="mt-8 text-xs text-pb-muted text-center max-w-md">
          Cancel anytime. No hidden fees. Your prompts are always exportable — even on the free plan.
        </p>
      </main>

      <Footer />
    </div>
  );
}

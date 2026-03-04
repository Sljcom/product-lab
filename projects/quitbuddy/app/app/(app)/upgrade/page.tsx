'use client';

import { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Sparkles, Check, Users, Flame, BarChart2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const PRO_FEATURES = [
  { icon: Flame, text: 'Track up to 5 habits simultaneously' },
  { icon: Users, text: 'Create your own private group' },
  { icon: BarChart2, text: 'Weekly insights and streak history' },
  { icon: Check, text: 'Priority crisis response notification' },
  { icon: Sparkles, text: 'Pro badge on your profile' },
];

export default function UpgradePage() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [loading, setLoading] = useState(false);

  async function handleSubscribe() {
    setLoading(true);
    const res = await fetch('/api/billing/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ billing }),
    });

    if (res.ok) {
      const { url } = (await res.json()) as { url: string };
      window.location.href = url;
    } else {
      setLoading(false);
    }
  }

  return (
    <PageContainer narrow>
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#9B89C4]/10 rounded-full text-[#9B89C4] text-sm font-medium mb-4">
          <Sparkles size={14} />
          QuitBuddy Pro
        </div>
        <h1
          className="text-3xl font-light text-[#2D3142] mb-3"
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          Supercharge your journey
        </h1>
        <p className="text-[#7A7F88] text-sm">
          Everything you need to quit for good — and support others too.
        </p>
      </div>

      {/* Billing toggle */}
      <div className="flex gap-2 p-1 bg-[#E8E4DE]/50 rounded-xl mb-6">
        {(['monthly', 'annual'] as const).map((period) => (
          <button
            key={period}
            onClick={() => setBilling(period)}
            className={cn(
              'flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-150',
              billing === period
                ? 'bg-white shadow-sm text-[#2D3142]'
                : 'text-[#7A7F88] hover:text-[#2D3142]'
            )}
          >
            {period === 'monthly' ? 'Monthly' : 'Annual'}
            {period === 'annual' && (
              <span className="ml-1.5 text-[10px] font-semibold text-[#4A7C59] bg-[#4A7C59]/10 px-1.5 py-0.5 rounded-full">
                SAVE 33%
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Pricing card */}
      <Card elevated className="mb-6 text-center border-[#9B89C4]/30">
        <div
          className="text-5xl font-light text-[#2D3142] mb-1"
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          {billing === 'monthly' ? '$4.99' : '$3.33'}
        </div>
        <p className="text-sm text-[#7A7F88] mb-6">
          {billing === 'monthly' ? 'per month' : 'per month, billed $39.99 annually'}
        </p>

        <Button fullWidth size="lg" onClick={handleSubscribe} loading={loading}>
          <Sparkles size={16} />
          Get Pro
        </Button>

        <p className="text-xs text-[#7A7F88] mt-3">
          Cancel anytime. No questions asked.
        </p>
      </Card>

      {/* Features */}
      <Card>
        <h2 className="text-sm font-semibold text-[#2D3142] mb-4">
          Everything in Pro:
        </h2>
        <ul className="space-y-3">
          {PRO_FEATURES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-sm text-[#2D3142]">
              <div className="w-6 h-6 rounded-lg bg-[#4A7C59]/10 flex items-center justify-center shrink-0">
                <Icon size={13} className="text-[#4A7C59]" />
              </div>
              {text}
            </li>
          ))}
        </ul>
      </Card>

      <p className="text-center text-xs text-[#7A7F88] mt-6">
        Payments processed securely by Stripe. Your financial data never touches
        our servers.
      </p>
    </PageContainer>
  );
}

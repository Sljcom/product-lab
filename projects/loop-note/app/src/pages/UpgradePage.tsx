import { CheckCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuthStore } from '@/stores/useAuthStore'
import { toastEmitter } from '@/components/ui/Toast'

const proFeatures = [
  'Mood trend line chart (30, 90, 365 days)',
  'Word cloud from your entries',
  'Pattern insights ("Higher mood on weekends")',
  'PDF & TXT export of all entries',
  'Custom visual themes (dark, light, nature)',
  'Unlimited data export',
  'Priority support',
]

export function UpgradePage() {
  const { isPro } = useAuthStore()

  function handleCheckout() {
    // Stripe checkout would go here
    toastEmitter.show('Stripe checkout coming soon — Stripe keys not configured', 'error')
  }

  if (isPro) {
    return (
      <div className="p-6 max-w-xl mx-auto flex flex-col items-center gap-6 text-center pt-16">
        <div className="w-16 h-16 rounded-full bg-violet/10 flex items-center justify-center">
          <Sparkles size={28} strokeWidth={1.5} className="text-lavender" />
        </div>
        <h1 className="text-3xl font-serif text-cream">You're on Pro</h1>
        <p className="text-pewter text-sm">
          You have access to all Pro features. Thank you for supporting LoopNote.
        </p>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-xl mx-auto flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-serif text-cream">Upgrade to Pro</h1>
        <p className="text-pewter text-sm">Unlock deeper insights into your emotional patterns.</p>
      </div>

      {/* Pricing cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={handleCheckout}
          className="bg-twilight border-2 border-violet rounded-2xl p-6 flex flex-col gap-3 text-left hover:border-violet-light transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs text-pewter mb-1">Monthly</p>
            <p className="text-3xl font-serif text-cream">$3.99<span className="text-sm text-pewter">/mo</span></p>
          </div>
          <div
            className="text-xs text-white font-medium px-3 py-1 rounded-full self-start"
            style={{ background: '#8B5CF6' }}
          >
            Most flexible
          </div>
        </button>

        <button
          type="button"
          onClick={handleCheckout}
          className="bg-twilight border border-mist rounded-2xl p-6 flex flex-col gap-3 text-left hover:border-violet transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs text-pewter mb-1">Annual</p>
            <p className="text-3xl font-serif text-cream">$29.99<span className="text-sm text-pewter">/yr</span></p>
          </div>
          <div
            className="text-xs font-medium px-3 py-1 rounded-full self-start"
            style={{ background: '#10B981', color: '#F5F0E8' }}
          >
            Save 37%
          </div>
        </button>
      </div>

      <Button variant="primary" size="lg" onClick={handleCheckout} className="w-full">
        <Sparkles size={16} strokeWidth={1.5} />
        Start Pro — cancel anytime
      </Button>

      {/* Features list */}
      <div className="bg-twilight border border-mist rounded-xl p-5 flex flex-col gap-3">
        <h2 className="text-sm font-medium text-cream">Everything in Pro:</h2>
        <ul className="flex flex-col gap-2">
          {proFeatures.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-cream">
              <CheckCircle size={14} style={{ color: '#8B5CF6' }} className="shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-center text-xs text-pewter">
        Cancel anytime. No hidden fees. Data export included on all plans.
      </p>
    </div>
  )
}

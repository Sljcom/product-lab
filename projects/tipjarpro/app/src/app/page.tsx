import Link from "next/link";
import { ArrowRight, TrendingUp, Lock, BarChart2, Zap, CheckCircle } from "lucide-react";
import Logo from "@/components/illustrations/Logo";

const features = [
  {
    icon: TrendingUp,
    title: "Live goal bars",
    description:
      "Animated progress bars create urgency and social proof. Visitors see real progress — and want to contribute.",
  },
  {
    icon: Zap,
    title: "3-click checkout",
    description:
      "Embedded Stripe checkout with Apple Pay and Google Pay. No redirects, no accounts needed for supporters.",
  },
  {
    icon: Lock,
    title: "Gated content",
    description:
      "Reward subscribers with exclusive posts delivered via magic link. No account creation required.",
  },
  {
    icon: BarChart2,
    title: "Real analytics",
    description:
      "See your visitor-to-supporter conversion rate, traffic sources, and earnings trend — all in one dashboard.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Start collecting support today",
    fee: "5% platform fee",
    features: [
      "Custom support page",
      "Goal bars & tiers",
      "One-time tips",
      "Gated content",
      "Basic analytics",
    ],
    cta: "Start for free",
    href: "/signup",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$8",
    period: "per month",
    description: "For creators earning $160+/month",
    fee: "0% platform fee",
    features: [
      "Everything in Free",
      "0% platform fee",
      "Full analytics dashboard",
      "A/B testing (coming soon)",
      "Priority support",
    ],
    cta: "Start Pro",
    href: "/signup?plan=pro",
    highlight: true,
  },
];

const stats = [
  { value: "12%+", label: "Avg. conversion rate" },
  { value: "0%", label: "Fees on Pro plan" },
  { value: "3 clicks", label: "To complete a payment" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo size={28} />
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Start free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
          <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" aria-hidden="true" />
          Patreon raised fees. Your page should convert better.
        </div>

        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
          Creator support pages
          <span className="block text-indigo-600">built to convert.</span>
        </h1>

        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Goal bars, recurring tiers, gated content, and real analytics.
          The only support page platform designed around conversion — not just payments.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/signup"
            className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
          >
            Create your page free
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
          <p className="text-sm text-slate-500">
            No credit card required
          </p>
        </div>

        {/* Stats row */}
        <div className="flex flex-col sm:flex-row gap-8 justify-center mt-16 pt-16 border-t border-slate-100">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-4xl font-bold text-indigo-600 font-mono">
                {value}
              </p>
              <p className="text-sm text-slate-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo preview */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold text-slate-900 text-center mb-4">
            See what your page looks like
          </h2>
          <p className="text-slate-500 text-center mb-12 max-w-xl mx-auto">
            Every TipJar Pro page is designed to maximize conversions — not just look good.
          </p>

          {/* Simulated creator page */}
          <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-[0_4px_32px_rgb(0,0,0/0.10)] overflow-hidden">
            <div className="p-6 text-center border-b border-slate-100">
              <div
                className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="text-white text-2xl font-display font-bold">S</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">Sofia Illustrates</h3>
              <p className="text-sm text-slate-500 mt-1">Artist &amp; Tutorial Creator</p>
            </div>
            <div className="p-6 border-b border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-700">Monthly goal</span>
                <span className="text-sm font-mono font-semibold text-amber-600">$340 / $500</span>
              </div>
              <div
                className="h-3 bg-slate-100 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={68}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Monthly goal: 68% complete"
              >
                <div className="h-full bg-amber-400 rounded-full" style={{ width: "68%" }} />
              </div>
              <p className="text-xs text-slate-500 mt-2">42 supporters · 68% to goal</p>
            </div>
            <div className="p-6">
              <div className="flex gap-2 mb-4">
                {["$5", "$10", "$25"].map((amount) => (
                  <button
                    key={amount}
                    className="flex-1 py-2 text-sm font-semibold border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors text-slate-700"
                  >
                    {amount}
                  </button>
                ))}
              </div>
              <button className="w-full py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl">
                Support Sofia — $3/month
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="font-display text-3xl font-bold text-slate-900 text-center mb-4">
          Every decision is about conversion
        </h2>
        <p className="text-slate-500 text-center mb-12 max-w-xl mx-auto">
          Other platforms treat the support page as a profile. TipJar Pro treats it as a landing page.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-card">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center mb-4">
                <Icon size={20} className="text-indigo-600" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-slate-50 py-20" id="pricing">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold text-slate-900 text-center mb-4">
            Simple pricing
          </h2>
          <p className="text-slate-500 text-center mb-12">
            Start free. Upgrade when the fee savings pay for it.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-2xl border p-8 shadow-card ${
                  plan.highlight ? "border-indigo-300 ring-2 ring-indigo-500" : "border-slate-200"
                }`}
              >
                {plan.highlight && (
                  <div className="inline-flex items-center bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    Most popular
                  </div>
                )}
                <h3 className="font-display text-xl font-bold text-slate-900">{plan.name}</h3>
                <div className="flex items-end gap-1 my-2">
                  <span className="font-display text-4xl font-extrabold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 text-sm pb-1">/{plan.period}</span>
                </div>
                <p className="text-sm text-slate-500 mb-1">{plan.description}</p>
                <p className="text-sm font-semibold text-amber-600 mb-6">{plan.fee}</p>
                <ul className="space-y-2 mb-8" role="list">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle size={15} className="text-emerald-500 shrink-0" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.href}
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                    plan.highlight
                      ? "bg-indigo-600 text-white hover:bg-indigo-700"
                      : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size={24} />
          <nav className="flex gap-6" aria-label="Footer navigation">
            <Link href="/privacy" className="text-sm text-slate-500 hover:text-slate-700">Privacy</Link>
            <Link href="/terms" className="text-sm text-slate-500 hover:text-slate-700">Terms</Link>
            <Link href="/login" className="text-sm text-slate-500 hover:text-slate-700">Sign in</Link>
          </nav>
          <p className="text-sm text-slate-400">© 2026 TipJar Pro</p>
        </div>
      </footer>
    </div>
  );
}

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Zap, BarChart3, Eye, Smartphone, Lock } from "lucide-react";
import { Logo } from "@/components/Logo.tsx";
import { OnboardingHero } from "@/illustrations/OnboardingHero.tsx";

const features = [
  { icon: Zap, title: "Quick Entry", desc: "Add expenses in under 10 seconds. Tap, categorize, done." },
  { icon: BarChart3, title: "Visual Budgets", desc: "Thermometer-style progress bars show exactly where you stand." },
  { icon: Shield, title: "100% Private", desc: "Your data never leaves your device. No bank linking required." },
  { icon: Eye, title: "Spending Insights", desc: "See trends, patterns, and anomalies in your spending." },
  { icon: Smartphone, title: "Works Everywhere", desc: "Install as a PWA on any device. Works offline." },
  { icon: Lock, title: "No Account Needed", desc: "Start tracking immediately. No signup, no email, no friction." },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-elevated">
      {/* Nav */}
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Logo />
          <Link
            to="/"
            className="rounded-[var(--radius-button)] bg-primary-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
          >
            Open App
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-4 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <OnboardingHero className="mx-auto mb-8 size-40" />
          <h1 className="font-heading text-4xl font-bold leading-tight text-text-primary sm:text-5xl">
            See where your money
            <br />
            <span className="text-primary-600">actually goes</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-text-secondary">
            Beautiful visual budgets, lightning-fast expense tracking, and complete privacy.
            No bank linking. No account. Just open and start.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/"
              className="rounded-[var(--radius-button)] bg-primary-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-primary-700 hover:shadow-xl"
            >
              Start Tracking — Free
            </Link>
            <span className="text-xs text-text-muted">No account needed. Data stays on your device.</span>
          </div>
        </motion.div>
      </section>

      {/* Features grid */}
      <section className="border-t border-border bg-surface py-20">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center font-heading text-2xl font-bold text-text-primary">
            Everything you need, nothing you don&apos;t
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-[var(--radius-card)] border border-border bg-surface-elevated p-6"
              >
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-text-primary">{title}</h3>
                <p className="mt-1 text-sm text-text-secondary">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-20 text-center">
        <h2 className="font-heading text-2xl font-bold text-text-primary">Ready to take control?</h2>
        <p className="mt-2 text-text-secondary">Free forever. No credit card. No strings attached.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-[var(--radius-button)] bg-primary-600 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-primary-700"
        >
          Start Tracking Now
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 sm:flex-row sm:justify-between">
          <Logo variant="icon" className="size-6" />
          <div className="flex items-center gap-4 text-xs text-text-muted">
            <Link to="/privacy" className="hover:text-text-secondary">Privacy</Link>
            <span>Made with care. Your data, your device.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

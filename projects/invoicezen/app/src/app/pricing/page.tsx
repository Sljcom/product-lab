import Link from "next/link";
import { Logo } from "@/components/icons/Logo";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, honest pricing for InvoiceZen. Start free, upgrade when you need more.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/"><Logo size="md" showText /></Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Log in</Link>
            <Link href="/signup" className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 transition-colors">Start Free</Link>
          </div>
        </nav>
      </header>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Simple, honest pricing</h1>
            <p className="mt-6 text-lg text-gray-600">
              Start free with 5 invoices per month. Upgrade to Pro for unlimited invoicing.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-3">
            <PlanCard
              name="Free"
              price="$0"
              period="/month"
              description="Perfect for getting started."
              features={["5 invoices per month", "Unlimited clients", "Professional PDF invoices", "Email sending", "Payment tracking", "Revenue dashboard", "Tax calculation"]}
              cta="Get Started Free"
              ctaHref="/signup"
              highlight={false}
            />
            <PlanCard
              name="Pro"
              price="$3.99"
              period="/month"
              subtext="or $39.99/year (save 16%)"
              description="For active freelancers."
              features={["Unlimited invoices", "Everything in Free", "Automated reminders", "Recurring invoices", "CSV & PDF export", "Remove InvoiceZen badge", "Multi-currency", "Priority support"]}
              cta="Start Free Trial"
              ctaHref="/signup"
              highlight={true}
              badge="Most Popular"
            />
            <PlanCard
              name="Lifetime"
              price="$34.99"
              period="one-time"
              description="Pay once, use forever."
              features={["Everything in Pro", "No recurring payments", "Lifetime updates", "Early access to features", "Founding member badge"]}
              cta="Buy Lifetime Access"
              ctaHref="/signup"
              highlight={false}
            />
          </div>

          <div className="mx-auto mt-20 max-w-2xl">
            <h2 className="text-center text-2xl font-bold text-gray-900">Common questions</h2>
            <div className="mt-8 divide-y divide-gray-200">
              {[
                { q: "Can I really use InvoiceZen for free?", a: "Yes! 5 invoices per month, forever. No credit card required." },
                { q: "What happens if I hit the free limit?", a: "You'll see a prompt to upgrade. Existing invoices stay accessible." },
                { q: "Can I cancel anytime?", a: "Absolutely. No contracts, no fees. Downgrade to Free anytime." },
                { q: "Is my data secure?", a: "Yes. PostgreSQL with row-level security, HTTPS everywhere, GDPR compliant. Export or delete anytime." },
              ].map((faq) => (
                <div key={faq.q} className="py-5">
                  <h3 className="font-semibold text-gray-900">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

interface PlanCardProps {
  name: string;
  price: string;
  period: string;
  subtext?: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
  highlight: boolean;
  badge?: string;
}

function PlanCard({ name, price, period, subtext, description, features, cta, ctaHref, highlight, badge }: PlanCardProps) {
  return (
    <div className={`relative rounded-2xl bg-white p-8 shadow-sm ${highlight ? "border-2 border-primary-600 shadow-lg" : "border border-gray-200"}`}>
      {badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-4 py-1.5 text-xs font-bold text-white uppercase tracking-wide">
          {badge}
        </div>
      )}
      <h2 className="text-xl font-semibold text-gray-900">{name}</h2>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-mono text-5xl font-bold text-gray-900">{price}</span>
        <span className="text-gray-500">{period}</span>
      </div>
      {subtext && <p className="mt-1 text-xs text-gray-400">{subtext}</p>}
      <p className="mt-3 text-sm text-gray-600">{description}</p>
      <ul className="mt-8 space-y-3.5">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
            {f}
          </li>
        ))}
      </ul>
      <Link
        href={ctaHref}
        className={`mt-10 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
          highlight
            ? "bg-primary-600 text-white shadow-sm hover:bg-primary-700"
            : "border border-gray-300 text-gray-700 hover:bg-gray-50"
        }`}
      >
        {cta}
        {highlight && <ArrowRight className="h-4 w-4" />}
      </Link>
    </div>
  );
}

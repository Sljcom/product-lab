import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, X } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Accordion from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, affordable pricing for Digital Product Passports. Free for up to 10 products.",
};

interface PlanFeature {
  text: string;
  included: boolean;
}

interface Plan {
  name: string;
  price: string;
  priceNote: string;
  description: string;
  features: PlanFeature[];
  cta: string;
  ctaHref: string;
  popular?: boolean;
  badge?: string;
}

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    priceNote: "forever",
    description: "Perfect for getting started. Create up to 10 product passports.",
    features: [
      { text: "Up to 10 products", included: true },
      { text: "Hosted passport pages", included: true },
      { text: "QR code generation (PNG & SVG)", included: true },
      { text: "ESPR compliance validation", included: true },
      { text: "Material composition tracking", included: true },
      { text: "PassportForge branding on pages", included: true },
      { text: "Custom branding", included: false },
      { text: "Scan analytics", included: false },
      { text: "Bulk CSV import", included: false },
      { text: "Team access", included: false },
    ],
    cta: "Get Started Free",
    ctaHref: "/signup",
  },
  {
    name: "Pro",
    price: "$9",
    priceNote: "/month",
    description: "For growing brands that need unlimited passports and custom branding.",
    popular: true,
    badge: "Most Popular",
    features: [
      { text: "Unlimited products", included: true },
      { text: "Hosted passport pages", included: true },
      { text: "QR code generation (PNG & SVG)", included: true },
      { text: "ESPR compliance validation", included: true },
      { text: "Material composition tracking", included: true },
      { text: "Custom brand logo on pages", included: true },
      { text: "Remove PassportForge branding", included: true },
      { text: "Scan analytics", included: true },
      { text: "Bulk CSV import", included: false },
      { text: "Team access", included: false },
    ],
    cta: "Start Pro Trial",
    ctaHref: "/signup",
  },
  {
    name: "Studio",
    price: "$29",
    priceNote: "/month",
    description: "For teams and brands managing large product catalogs.",
    badge: "For Teams",
    features: [
      { text: "Unlimited products", included: true },
      { text: "Hosted passport pages", included: true },
      { text: "QR code generation (PNG & SVG)", included: true },
      { text: "ESPR compliance validation", included: true },
      { text: "Material composition tracking", included: true },
      { text: "Custom brand logo on pages", included: true },
      { text: "Remove PassportForge branding", included: true },
      { text: "Scan analytics", included: true },
      { text: "Bulk CSV import", included: true },
      { text: "Team access (up to 5 members)", included: true },
    ],
    cta: "Start Studio Trial",
    ctaHref: "/signup",
  },
];

export default function PricingPage() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl sm:text-4xl text-ink mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-charcoal max-w-xl mx-auto">
            Start free, upgrade when you need more. No hidden fees, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.popular
                  ? "border-forge-blue border-2 relative"
                  : "relative"
              }
            >
              {plan.badge && (
                <span
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 text-xs font-semibold rounded-pill ${
                    plan.popular
                      ? "bg-forge-blue text-white"
                      : "bg-mist text-charcoal border border-cloud"
                  }`}
                >
                  {plan.badge}
                </span>
              )}

              <div className="text-center mb-6">
                <h2 className="text-lg font-semibold text-ink mb-1">{plan.name}</h2>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="font-serif text-4xl text-ink">{plan.price}</span>
                  <span className="text-sm text-slate">{plan.priceNote}</span>
                </div>
                <p className="text-sm text-slate">{plan.description}</p>
              </div>

              <ul className="space-y-2.5 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-start gap-2 text-sm">
                    {feature.included ? (
                      <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                    ) : (
                      <X className="h-4 w-4 text-slate/40 shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? "text-charcoal" : "text-slate/60"}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Link href={plan.ctaHref} className="block">
                <Button
                  variant={plan.popular ? "primary" : "secondary"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </Card>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl text-ink text-center mb-8">
            Frequently asked questions
          </h2>
          <Accordion
            items={[
              {
                question: "What happens when I hit 10 products on the Free plan?",
                answer: "You can keep using your existing passports, but you won't be able to create new ones. Upgrade to Pro for unlimited products at any time.",
              },
              {
                question: "Can I switch plans at any time?",
                answer: "Yes! Upgrade or downgrade at any time. When you upgrade, you get immediate access. When you downgrade, changes take effect at the end of your billing cycle.",
              },
              {
                question: "Is there a long-term contract?",
                answer: "No. All plans are month-to-month with no commitment. Cancel anytime, and your passports remain active until the end of your billing period.",
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit and debit cards via Stripe. All payments are processed securely.",
              },
              {
                question: "Do I need to pay to comply with EU regulations?",
                answer: "You can create up to 10 compliant passports entirely free. Most artisans with small product lines can start with the Free plan.",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

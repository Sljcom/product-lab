import { Check } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

const tiers: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying ShipLog on a single project.",
    features: [
      "1 project",
      "5 AI generations per month",
      "Public changelog page",
      "30-day history",
      "Basic analytics",
      "RSS feed",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$5.99",
    period: "/month",
    description: "For indie devs and small SaaS teams who ship often.",
    features: [
      "Unlimited projects",
      "Unlimited AI generations",
      "Custom domain support",
      "Embeddable widget",
      "Email subscriber notifications",
      "Full history",
      "No ShipLog branding",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$12.99",
    period: "/month",
    description: "For growing dev teams with editorial workflows.",
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Editorial review workflow",
      "API access",
      "Slack & Discord integration",
      "Advanced analytics",
      "Team dashboard",
    ],
    cta: "Start Free Trial",
  },
];

export function PricingCards() {
  return (
    <section id="pricing" className="bg-white py-20 dark:bg-surface-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
            Start free. Upgrade when you need more. Cancel anytime.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative rounded-xl border p-6 transition-shadow duration-200",
                tier.highlighted
                  ? "border-brand-500 bg-white shadow-lg shadow-brand-500/10 dark:border-brand-400 dark:bg-surface-800"
                  : "border-slate-200 bg-white dark:border-slate-700 dark:bg-surface-800"
              )}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-xs font-medium text-white">
                  Most Popular
                </span>
              )}

              <div className="mb-5">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {tier.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-slate-900 dark:text-white">
                    {tier.price}
                  </span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {tier.period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {tier.description}
                </p>
              </div>

              <ul className="mb-6 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-accent-500"
                    />
                    <span className="text-slate-600 dark:text-slate-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link href="/auth/login" className="block">
                <Button
                  variant={tier.highlighted ? "primary" : "secondary"}
                  size="md"
                  className="w-full"
                >
                  {tier.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

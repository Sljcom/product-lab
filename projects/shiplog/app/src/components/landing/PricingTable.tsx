import { Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean;
}

const TIERS: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for side projects and open source.",
    features: [
      "1 project",
      "5 AI generations / month",
      "Public changelog page",
      "RSS feed",
      "\"Powered by ShipLog\" badge",
    ],
    cta: "Get Started",
    href: "/auth/login",
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "For developers shipping serious products.",
    features: [
      "Unlimited projects",
      "Unlimited AI generations",
      "Custom domain",
      "Embeddable widget",
      "Email subscriber notifications",
      "Analytics dashboard",
      "Remove ShipLog branding",
      "Priority support",
    ],
    cta: "Start Free Trial",
    href: "/auth/login?plan=pro",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$29",
    period: "/month",
    description: "For teams that ship together.",
    features: [
      "Everything in Pro",
      "5 team members",
      "Editorial workflow (draft → review → publish)",
      "Team analytics",
      "API access",
      "SSO (coming soon)",
    ],
    cta: "Contact Us",
    href: "/auth/login?plan=team",
  },
];

export function PricingTable() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
            Start free. Upgrade when you need more.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "relative flex flex-col rounded-xl border p-6 sm:p-8",
                tier.highlighted
                  ? "border-brand-500 bg-white shadow-lg shadow-brand-500/10 dark:border-brand-400 dark:bg-surface-800"
                  : "border-slate-200 bg-white dark:border-slate-700 dark:bg-surface-800"
              )}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}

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
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                {tier.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={16}
                      className={cn(
                        "mt-0.5 shrink-0",
                        tier.highlighted
                          ? "text-brand-500 dark:text-brand-400"
                          : "text-accent-500"
                      )}
                    />
                    <span className="text-slate-700 dark:text-slate-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link href={tier.href} className="mt-8">
                <Button
                  variant={tier.highlighted ? "primary" : "secondary"}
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

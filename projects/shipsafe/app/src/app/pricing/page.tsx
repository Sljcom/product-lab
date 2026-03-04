import type { Metadata } from "next";
import Link from "next/link";
import { Check, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PLAN_FEATURES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for ShipSafe. Start free, upgrade when you need more.",
};

const PLANS = [
  {
    key: "free" as const,
    highlight: false,
    cta: "Start Free",
    href: "/scan",
  },
  {
    key: "builder" as const,
    highlight: true,
    cta: "Get Builder",
    href: "/scan",
  },
  {
    key: "pro" as const,
    highlight: false,
    cta: "Get Pro",
    href: "/scan",
  },
] as const;

const FAQ = [
  {
    q: "Do I need to sign up to scan?",
    a: "No! Your first scan is completely free and requires no account. You only need to sign up if you want to save reports or unlock unlimited scans.",
  },
  {
    q: "Is my code stored anywhere?",
    a: "No. Your source code is analyzed in memory and immediately discarded. We only store the scan results (findings and scores), never your actual code.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. You can cancel your subscription at any time from your settings page. You'll keep your current plan until the end of your billing period.",
  },
  {
    q: "What languages do you support?",
    a: "Currently JavaScript, TypeScript, Python, HTML, and CSS. We're adding more languages based on what our users build with.",
  },
  {
    q: "How is this different from Snyk or other tools?",
    a: "ShipSafe is built specifically for non-developers who use AI coding tools. Our reports are in plain English with one-click fixes, not developer jargon with CVE scores.",
  },
] as const;

export default function PricingPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center">
          <Badge variant="indigo" size="md">
            Simple pricing
          </Badge>
          <h1 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">
            Plans that grow with you
          </h1>
          <p className="mt-2 text-gray-600">
            Start free. Upgrade when you need more scans, features, or team
            access.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {PLANS.map(({ key, highlight, cta, href }) => {
            const plan = PLAN_FEATURES[key];
            return (
              <div
                key={key}
                className={cn(
                  "relative rounded-2xl border p-6 transition-shadow hover:shadow-card-hover",
                  highlight
                    ? "border-indigo bg-indigo-subtle/30 shadow-lg ring-1 ring-indigo"
                    : "border-gray-200 bg-white"
                )}
              >
                {highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="indigo" size="md">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <h3 className="text-lg font-semibold text-navy">
                  {plan.name}
                </h3>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-navy">
                    ${plan.price}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-sm text-gray-500">/month</span>
                  )}
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-safe" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link href={href} className="block">
                    <Button
                      variant={highlight ? "primary" : "secondary"}
                      className="w-full"
                    >
                      {cta}
                      <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-center text-2xl font-bold text-navy">
            Frequently asked questions
          </h2>
          <div className="mx-auto mt-8 max-w-2xl divide-y divide-gray-200">
            {FAQ.map(({ q, a }) => (
              <div key={q} className="py-5">
                <h3 className="text-sm font-semibold text-gray-900">{q}</h3>
                <p className="mt-1 text-sm text-gray-600">{a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600">
            Not sure which plan? Start with a free scan.
          </p>
          <Link href="/scan" className="mt-4 inline-block">
            <Button>
              <Shield className="size-4" />
              Scan Your Code Free
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

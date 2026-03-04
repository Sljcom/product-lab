import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "ResumeForge pricing — 3 free tailorings per month or unlimited with Pro for $4.99/mo.",
};

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try it out — no account required",
    features: [
      "3 tailorings per month",
      "Full ATS match scoring",
      "PDF & DOCX downloads",
      "All resume templates",
    ],
    cta: "Get Started",
    href: "/tailor",
    highlighted: false,
  },
  {
    name: "Pro Monthly",
    price: "$4.99",
    period: "/month",
    description: "Unlimited tailorings for active job seekers",
    features: [
      "Unlimited tailorings",
      "Full ATS match scoring",
      "PDF & DOCX downloads",
      "All resume templates",
      "Tailoring history",
      "Saved resumes",
      "Priority support",
    ],
    cta: "Start Pro",
    href: "/login?redirect=/dashboard/settings",
    highlighted: true,
  },
  {
    name: "Pro Lifetime",
    price: "$39.99",
    period: "one-time",
    description: "Pay once, use forever",
    features: [
      "Everything in Pro Monthly",
      "No recurring charges",
      "Lifetime updates",
      "Early access to new features",
    ],
    cta: "Get Lifetime",
    href: "/login?redirect=/dashboard/settings",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Simple, fair pricing</h1>
          <p className="mt-3 text-gray-600">
            Start free. Upgrade when you need unlimited tailorings.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={clsx(
                "flex flex-col rounded-2xl border p-6",
                plan.highlighted
                  ? "border-primary bg-blue-50/50 shadow-lg"
                  : "border-gray-200 bg-white"
              )}
            >
              {plan.highlighted && (
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  Most Popular
                </p>
              )}
              <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
              <div className="mt-2">
                <span className="text-3xl font-extrabold text-gray-900">{plan.price}</span>
                <span className="text-sm text-gray-500"> {plan.period}</span>
              </div>
              <p className="mt-2 text-sm text-gray-500">{plan.description}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link href={plan.href} className="mt-6">
                <Button
                  variant={plan.highlighted ? "primary" : "outline"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-gray-400">
          Also available: Pro Annual at $39.99/yr (save 33%). All plans include a 7-day money-back guarantee.
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import clsx from "clsx";

interface PricingSectionProps {
  currentTier?: "free" | "pro";
  onSelect?: (plan: "monthly" | "annual" | "lifetime") => void;
}

const plans = [
  {
    id: "free" as const,
    name: "Free",
    price: "$0",
    period: "forever",
    features: [
      "Track up to 3 debts",
      "Snowball & avalanche comparison",
      "Progress dashboard",
      "Payment logging",
      "Mountain visualization",
    ],
    cta: "Current Plan",
    highlight: false,
  },
  {
    id: "lifetime" as const,
    name: "Pro Lifetime",
    price: "$29.99",
    period: "one-time",
    features: [
      "Unlimited debts",
      "What-if scenarios",
      "Amortization tables",
      "Custom priority ordering",
      "Shareable milestone cards",
      "Community feed access",
      "Priority support",
    ],
    cta: "Get Lifetime — $29.99",
    highlight: true,
    badge: "Most Popular",
  },
  {
    id: "monthly" as const,
    name: "Pro Monthly",
    price: "$2.99",
    period: "/month",
    features: [
      "Everything in Lifetime",
      "Cancel anytime",
    ],
    cta: "Start Pro — $2.99/mo",
    highlight: false,
  },
];

export function PricingSection({ currentTier, onSelect }: PricingSectionProps) {
  const [loading, setLoading] = useState<string | null>(null);

  const handleSelect = async (planId: string) => {
    if (planId === "free" || !onSelect) return;
    setLoading(planId);
    const plan = planId === "lifetime" ? "lifetime" : planId === "monthly" ? "monthly" : "annual";
    onSelect(plan);
    // Loading state cleared by redirect
  };

  return (
    <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
      {plans.map((plan) => (
        <Card
          key={plan.id}
          className={clsx(
            "relative flex flex-col border-2",
            plan.highlight
              ? "border-emerald-500 shadow-lg shadow-emerald-100"
              : "border-transparent"
          )}
          padding="lg"
        >
          {plan.badge && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge label={plan.badge} variant="success" />
            </div>
          )}
          <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
            <span className="text-sm text-gray-500">{plan.period}</span>
          </div>
          <ul className="mt-4 flex-1 space-y-2">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
          <Button
            variant={plan.highlight ? "primary" : "secondary"}
            className="mt-6"
            disabled={plan.id === "free" && currentTier === "free"}
            loading={loading === plan.id}
            onClick={() => handleSelect(plan.id)}
          >
            {currentTier === "pro" && plan.id !== "free" ? "Current Plan" : plan.cta}
          </Button>
        </Card>
      ))}
    </div>
  );
}

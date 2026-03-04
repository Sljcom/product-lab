"use client";

import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { PLANS } from "@/types/subscription";

export default function BillingPage() {
  const currentPlan = "free";

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/settings"
          className="inline-flex items-center gap-1 text-sm text-text-muted transition-colors hover:text-text-primary"
        >
          <ArrowLeft size={14} />
          Settings
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-text-primary">
          Billing & Subscription
        </h1>
      </div>

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <h2 className="text-sm font-semibold text-text-primary">
            Current Plan
          </h2>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-text-primary">Free</p>
              <p className="text-sm text-text-muted">
                1 public repo, monthly scans
              </p>
            </div>
            <span className="rounded-full bg-radar-600/10 px-3 py-1 text-xs font-medium text-radar-400">
              Active
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Plans */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">
          Available Plans
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PLANS.filter((p) => p.id !== "free").map((plan) => (
            <Card
              key={plan.id}
              className={cn(
                "p-5",
                plan.id === "pro" && "border-radar-600",
              )}
            >
              <div className="mb-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-text-primary">
                    {plan.name}
                  </h3>
                  {plan.id === "pro" && (
                    <span className="rounded-full bg-radar-600 px-2 py-0.5 text-xs font-medium text-white">
                      Popular
                    </span>
                  )}
                </div>
                <p className="mt-1">
                  <span className="score-display text-3xl text-text-primary">
                    ${plan.price}
                  </span>
                  <span className="text-sm text-text-muted">/month</span>
                </p>
              </div>
              <ul className="mb-6 space-y-2">
                {plan.features.slice(0, 4).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-xs text-text-secondary"
                  >
                    <Check size={12} className="text-grade-a" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.id === "pro" ? "primary" : "secondary"}
                className="w-full"
                size="sm"
              >
                Upgrade to {plan.name}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

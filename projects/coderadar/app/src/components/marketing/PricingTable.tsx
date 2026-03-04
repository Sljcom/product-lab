import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import Button from "@/components/ui/Button";
import { PLANS } from "@/types/subscription";

function PricingTable() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8" id="pricing">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-3 text-base text-text-secondary">
            Start free. Upgrade when you need more.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => {
            const isPopular = plan.id === "pro";
            return (
              <div
                key={plan.id}
                className={cn(
                  "relative flex flex-col rounded-xl border p-6",
                  isPopular
                    ? "border-radar-600 bg-surface-card shadow-lg shadow-radar-600/10"
                    : "border-surface-border bg-surface-card",
                )}
              >
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-radar-600 px-3 py-0.5 text-xs font-medium text-white">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {plan.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="score-display text-4xl text-text-primary">
                      {plan.price === 0 ? "$0" : `$${plan.price}`}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-sm text-text-muted">/month</span>
                    )}
                  </div>
                </div>

                <ul className="mb-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-grade-a"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href="/auth">
                  <Button
                    variant={isPopular ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {plan.price === 0 ? "Get Started Free" : "Start 14-Day Trial"}
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default PricingTable;

import type { Metadata } from "next";
import { Check, CreditCard } from "lucide-react";
import { Topbar } from "@/components/layout/Topbar";
import { Card, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Billing",
};

export default function BillingPage() {
  return (
    <>
      <Topbar title="Billing" description="Manage your subscription" />

      <div className="mx-auto max-w-2xl space-y-6 p-6">
        {/* Current plan */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <CardTitle>Free Plan</CardTitle>
                <Badge variant="default">Current</Badge>
              </div>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                1 project, 5 AI generations per month
              </p>
            </div>
          </div>
        </Card>

        {/* Upgrade options */}
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-brand-200 dark:border-brand-500/30" hover>
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Pro
              </h3>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">
                  $5.99
                </span>
                <span className="text-sm text-slate-500">/mo</span>
              </div>
            </div>
            <ul className="mb-6 space-y-2">
              {[
                "Unlimited projects",
                "Unlimited AI generations",
                "Custom domain",
                "Embeddable widget",
                "Email notifications",
                "No branding",
              ].map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
                >
                  <Check size={14} className="text-accent-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button variant="primary" size="md" className="w-full gap-1.5">
              <CreditCard size={16} />
              Upgrade to Pro
            </Button>
          </Card>

          <Card hover>
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Team
              </h3>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">
                  $12.99
                </span>
                <span className="text-sm text-slate-500">/mo</span>
              </div>
            </div>
            <ul className="mb-6 space-y-2">
              {[
                "Everything in Pro",
                "Up to 5 team members",
                "Editorial workflow",
                "API access",
                "Slack/Discord integration",
              ].map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"
                >
                  <Check size={14} className="text-accent-500" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button variant="secondary" size="md" className="w-full gap-1.5">
              <CreditCard size={16} />
              Upgrade to Team
            </Button>
          </Card>
        </div>
      </div>
    </>
  );
}

import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Download, Infinity, Check } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useAppStore } from "@/stores/useAppStore";
import { cn } from "@/lib/utils/cn";

const FEATURES = [
  { icon: Sparkles, text: "AI-powered sleep insights & correlations" },
  { icon: TrendingUp, text: "Unlimited history & trend analysis" },
  { icon: Download, text: "Full data export (JSON/CSV)" },
  { icon: Infinity, text: "Unlimited habit tracking categories" },
];

interface PlanInfo {
  id: string;
  name: string;
  price: string;
  period: string;
  popular: boolean;
  savings?: string;
}

const PLANS: PlanInfo[] = [
  { id: "monthly", name: "Monthly", price: "$2.99", period: "/month", popular: false },
  { id: "annual", name: "Annual", price: "$24.99", period: "/year", popular: true, savings: "Save 30%" },
  { id: "lifetime", name: "Lifetime", price: "$14.99", period: "one-time", popular: false },
];

export function UpgradePage() {
  const proStatus = useAppStore((s) => s.proStatus);
  const setProStatus = useAppStore((s) => s.setProStatus);
  const isPro = proStatus !== "free";

  function handleUpgrade(planId: string) {
    // In production, this would open Stripe checkout
    // For MVP demo, we simulate the upgrade
    setProStatus(planId as "monthly" | "annual" | "lifetime");
  }

  if (isPro) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 text-center"
      >
        <div className="flex size-16 items-center justify-center rounded-full bg-teal/20">
          <Check className="size-8 text-teal" />
        </div>
        <h2 className="text-xl font-bold text-moonlight">
          You&apos;re on Pro!
        </h2>
        <p className="text-sm text-mist">
          Enjoy unlimited insights and full data access.
        </p>
        <Badge variant="premium">
          {proStatus.charAt(0).toUpperCase() + proStatus.slice(1)} Plan
        </Badge>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <PageHeader
        title="Upgrade to Pro"
        subtitle="Unlock the full power of DreamLog"
      />

      <div className="space-y-3">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.text} className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-lg bg-lavender/15">
                <Icon className="size-4 text-lavender-light" />
              </div>
              <span className="text-sm text-moonlight">{feature.text}</span>
            </div>
          );
        })}
      </div>

      <div className="space-y-3">
        {PLANS.map((plan) => (
          <Card
            key={plan.id}
            className={cn(
              "cursor-pointer transition-all hover:border-lavender/50",
              plan.popular && "border-lavender/30 shadow-glow"
            )}
            onClick={() => handleUpgrade(plan.id)}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-moonlight">
                    {plan.name}
                  </span>
                  {plan.popular && <Badge variant="premium">Popular</Badge>}
                  {plan.savings && (
                    <Badge variant="success">{plan.savings}</Badge>
                  )}
                </div>
                <span className="text-xs text-mist">{plan.period}</span>
              </div>
              <span className="text-xl font-bold text-lavender-light">
                {plan.price}
              </span>
            </div>
          </Card>
        ))}
      </div>

      <p className="text-center text-xs text-mist">
        Payments processed securely via Stripe. Cancel anytime.
      </p>
    </motion.div>
  );
}

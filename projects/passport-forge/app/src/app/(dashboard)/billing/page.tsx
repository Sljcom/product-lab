"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useProfile } from "@/hooks/useProfile";
import { useSubscription } from "@/hooks/useSubscription";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Skeleton from "@/components/ui/Skeleton";
import Modal from "@/components/ui/Modal";
import {
  CreditCard,
  Check,
  ArrowRight,
  AlertTriangle,
  Shield,
  Zap,
  Crown,
} from "lucide-react";

interface PlanTier {
  name: string;
  key: "free" | "pro" | "studio";
  price: string;
  priceNote: string;
  icon: typeof Shield;
  features: string[];
  highlighted?: boolean;
}

const plans: PlanTier[] = [
  {
    name: "Free",
    key: "free",
    price: "$0",
    priceNote: "forever",
    icon: Shield,
    features: [
      "Up to 10 products",
      "Hosted passport pages",
      "QR code generation",
      "ESPR compliance checker",
      "Basic support",
    ],
  },
  {
    name: "Pro",
    key: "pro",
    price: "$9",
    priceNote: "/month",
    icon: Zap,
    highlighted: true,
    features: [
      "Unlimited products",
      "Custom branding",
      "Scan analytics",
      "Priority support",
      "Remove PassportForge badge",
      "Custom domain (coming soon)",
    ],
  },
  {
    name: "Studio",
    key: "studio",
    price: "$29",
    priceNote: "/month",
    icon: Crown,
    features: [
      "Everything in Pro",
      "CSV bulk import",
      "Team members (coming soon)",
      "API access (coming soon)",
      "Dedicated support",
      "White-label option",
    ],
  },
];

export default function BillingPage() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: subscription, isLoading: subLoading } = useSubscription();
  const queryClient = useQueryClient();

  const [upgrading, setUpgrading] = useState(false);
  const [cancelModal, setCancelModal] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const loading = profileLoading || subLoading;

  async function handleUpgrade(planKey: "pro" | "studio") {
    setUpgrading(true);
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planKey }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } finally {
      setUpgrading(false);
    }
  }

  async function handleManageBilling() {
    setUpgrading(true);
    try {
      const res = await fetch("/api/billing/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } finally {
      setUpgrading(false);
    }
  }

  async function handleCancel() {
    setCancelling(true);
    try {
      await fetch("/api/billing/cancel", { method: "POST" });
      setCancelModal(false);
      queryClient.invalidateQueries({ queryKey: ["subscription"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    } finally {
      setCancelling(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-80" />
          ))}
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const currentPlan = profile.plan;
  const isPaid = currentPlan !== "free";

  return (
    <div className="space-y-6">
      <h1 className="font-serif text-2xl text-ink">Billing</h1>

      {/* Current plan card */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-card bg-forge-teal-light flex items-center justify-center">
              <CreditCard className="h-6 w-6 text-forge-teal" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-medium text-ink">Current Plan</h2>
                <Badge
                  variant={
                    currentPlan === "studio"
                      ? "studio"
                      : currentPlan === "pro"
                        ? "pro"
                        : "draft"
                  }
                >
                  {currentPlan.charAt(0).toUpperCase() + currentPlan.slice(1)}
                </Badge>
              </div>
              {subscription && (
                <p className="text-xs text-slate mt-1">
                  {subscription.cancel_at_period_end
                    ? `Cancels on ${new Date(subscription.current_period_end).toLocaleDateString()}`
                    : `Renews on ${new Date(subscription.current_period_end).toLocaleDateString()}`}
                </p>
              )}
              {subscription?.status === "past_due" && (
                <p className="text-xs text-error mt-1 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  Payment past due — please update your payment method.
                </p>
              )}
            </div>
          </div>
          {isPaid && (
            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleManageBilling}
                loading={upgrading}
              >
                Manage Billing
              </Button>
              {!subscription?.cancel_at_period_end && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCancelModal(true)}
                >
                  Cancel
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Plan comparison */}
      <div>
        <h2 className="text-sm font-semibold text-charcoal mb-3">
          {isPaid ? "Your Plan" : "Choose a Plan"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => {
            const isCurrent = plan.key === currentPlan;
            const isDowngrade =
              (plan.key === "free" && isPaid) ||
              (plan.key === "pro" && currentPlan === "studio");
            const isUpgrade =
              (plan.key === "pro" && currentPlan === "free") ||
              (plan.key === "studio" && currentPlan !== "studio");

            return (
              <Card
                key={plan.key}
                className={
                  plan.highlighted && !isCurrent
                    ? "ring-2 ring-craft-gold"
                    : isCurrent
                      ? "ring-2 ring-forge-teal"
                      : ""
                }
              >
                <div className="flex items-center gap-2 mb-3">
                  <plan.icon className="h-5 w-5 text-forge-blue" />
                  <h3 className="font-medium text-ink">{plan.name}</h3>
                  {isCurrent && (
                    <Badge variant="compliant">Current</Badge>
                  )}
                </div>
                <div className="mb-4">
                  <span className="text-3xl font-semibold text-ink">
                    {plan.price}
                  </span>
                  <span className="text-sm text-slate ml-1">
                    {plan.priceNote}
                  </span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-charcoal"
                    >
                      <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {isCurrent ? (
                  <Button variant="secondary" disabled className="w-full">
                    Current Plan
                  </Button>
                ) : isUpgrade ? (
                  <Button
                    variant={plan.highlighted ? "accent" : "primary"}
                    className="w-full"
                    onClick={() =>
                      handleUpgrade(plan.key as "pro" | "studio")
                    }
                    loading={upgrading}
                  >
                    Upgrade
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : isDowngrade ? (
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={handleManageBilling}
                    loading={upgrading}
                  >
                    Downgrade
                  </Button>
                ) : null}
              </Card>
            );
          })}
        </div>
      </div>

      {/* Cancel modal */}
      <Modal
        open={cancelModal}
        onClose={() => setCancelModal(false)}
        title="Cancel Subscription"
        size="sm"
      >
        <p className="text-sm text-charcoal mb-4">
          Your subscription will remain active until the end of the current
          billing period. After that, your account will be downgraded to the Free
          plan and you will lose access to premium features.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setCancelModal(false)}>
            Keep Subscription
          </Button>
          <Button
            variant="danger"
            onClick={handleCancel}
            loading={cancelling}
          >
            Cancel Subscription
          </Button>
        </div>
      </Modal>
    </div>
  );
}

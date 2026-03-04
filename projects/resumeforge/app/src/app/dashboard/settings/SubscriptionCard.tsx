"use client";

import { useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface SubscriptionCardProps {
  subscription: string;
  stripeCustomerId: string | null;
}

function SubscriptionCard({ subscription, stripeCustomerId }: SubscriptionCardProps) {
  const [loading, setLoading] = useState(false);
  const isPro = subscription.startsWith("pro_");

  const planLabels: Record<string, string> = {
    free: "Free",
    pro_monthly: "Pro Monthly ($4.99/mo)",
    pro_annual: "Pro Annual ($39.99/yr)",
    pro_lifetime: "Pro Lifetime",
  };

  const handleManage = async () => {
    if (!stripeCustomerId) return;
    setLoading(true);

    try {
      const res = await fetch("/api/account/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Subscription</h2>
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium text-gray-900">
              {planLabels[subscription] ?? "Free"}
            </p>
            <Badge variant={isPro ? "success" : "default"}>
              {isPro ? "Active" : "Free Tier"}
            </Badge>
          </div>
          {isPro && stripeCustomerId ? (
            <Button variant="outline" onClick={handleManage} loading={loading}>
              Manage Subscription
            </Button>
          ) : (
            <Link href="/pricing">
              <Button>Upgrade to Pro</Button>
            </Link>
          )}
        </div>
      </Card>
    </section>
  );
}

export default SubscriptionCard;

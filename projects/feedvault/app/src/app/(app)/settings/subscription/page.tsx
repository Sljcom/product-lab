import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle } from "lucide-react";
import type { SubscriptionTier } from "@/types/common";
import ManageBillingButton from "./ManageBillingButton";

export default async function SubscriptionPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("subscription_tier, stripe_subscription_id")
    .eq("id", user!.id)
    .single();

  const tier = (profile?.subscription_tier ?? "free") as SubscriptionTier;
  const isSubscribed = tier !== "free";

  return (
    <div className="max-w-lg">
      <h2 className="text-lg font-medium text-gray-900 mb-6">Subscription</h2>

      {/* Current plan */}
      <div className="rounded-xl border border-gray-200 p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-gray-900">Current plan</h3>
          <Badge
            variant={tier === "free" ? "default" : tier === "plus" ? "primary" : "success"}
            className="capitalize"
          >
            {tier}
          </Badge>
        </div>
        {tier === "free" && (
          <p className="text-sm text-gray-600">
            You&apos;re on the free plan. Upgrade to unlock unlimited feeds, full-text search, tags, and more.
          </p>
        )}
        {tier === "plus" && (
          <p className="text-sm text-gray-600">
            Plus plan — unlimited feeds, bookmarks, collections, full-text search, tags, and highlights.
          </p>
        )}
        {tier === "pro" && (
          <p className="text-sm text-gray-600">
            Pro plan — everything in Plus plus advanced filters, reading stats, and priority support.
          </p>
        )}
      </div>

      {/* Upgrade CTAs for free users */}
      {tier === "free" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-5">
            <h3 className="font-semibold text-gray-900 mb-1">Plus — $3/month</h3>
            <ul className="space-y-1.5 mb-4">
              {["Unlimited feeds & bookmarks", "Full-text search", "Tags & highlights", "API access"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <Link href="/signup?plan=plus">
              <Button variant="primary" size="sm">Upgrade to Plus</Button>
            </Link>
          </div>
        </div>
      )}

      {/* Manage billing for paid users */}
      {isSubscribed && (
        <div>
          <ManageBillingButton />
          <p className="text-xs text-gray-500 mt-2">
            Cancel, update payment method, or view invoices.
          </p>
        </div>
      )}
    </div>
  );
}

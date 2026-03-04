import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Link from "next/link";
import { Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Subscription" };

export default async function SubscriptionPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: sitter } = await supabase.from("sitters").select("plan").eq("id", user.id).single();
  const plan = sitter?.plan ?? "free";

  const tabs = [
    { href: "/settings/account", label: "Account" },
    { href: "/settings/subscription", label: "Subscription" },
    { href: "/settings/privacy", label: "Privacy & Data" },
  ];

  const proFeatures = [
    "Unlimited clients & bookings",
    "Photo visit reports (up to 5 photos/visit)",
    "Online invoice payments via Stripe",
    "Client self-booking page",
    "Priority support",
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="section-title">Settings</h1>
      <div className="flex gap-1 border-b border-warm-200">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab.href === "/settings/subscription"
                ? "text-warm-900 border-teal"
                : "text-warm-600 border-transparent hover:text-warm-900"
            }`}
            aria-current={tab.href === "/settings/subscription" ? "page" : undefined}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <Card padding="lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-warm-900">Your Plan</h2>
          <Badge variant={plan === "pro" ? "teal" : "default"} size="md">{plan === "pro" ? "Pro" : "Free"}</Badge>
        </div>
        {plan === "free" ? (
          <>
            <p className="text-sm text-warm-600 mb-5">
              You&apos;re on the free plan. Upgrade to PetSitter Pro for $12/month to unlock all features.
            </p>
            <div className="space-y-2 mb-6">
              {proFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm text-warm-700">
                  <Check size={16} className="text-success shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
            <a
              href={`${process.env.NEXT_PUBLIC_APP_URL}/api/stripe/portal`}
              className="inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all bg-teal text-white hover:bg-teal-dark shadow-sm text-sm px-6 py-3 w-full text-center"
            >
              Upgrade to Pro — $12/mo
            </a>
          </>
        ) : (
          <>
            <p className="text-sm text-warm-600 mb-5">You&apos;re on the Pro plan. All features unlocked.</p>
            <a
              href="/api/stripe/portal"
              className="text-sm text-teal hover:underline"
            >
              Manage billing
            </a>
          </>
        )}
      </Card>
    </div>
  );
}

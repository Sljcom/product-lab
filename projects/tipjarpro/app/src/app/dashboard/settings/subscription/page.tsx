import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { Sparkles, CheckCircle } from "lucide-react";

export default async function SubscriptionPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: creator } = await supabase
    .from("creators")
    .select("plan, stripe_subscription_id")
    .eq("id", user.id)
    .single();

  if (!creator) redirect("/onboarding");

  const isPro = creator.plan === "pro";

  const proFeatures = [
    "0% platform fee on all transactions",
    "Full analytics dashboard with conversion funnels",
    "Referral source tracking",
    "Month-over-month comparisons",
    "A/B testing (coming soon)",
    "Priority email support",
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-slate-900">Subscription</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your TipJar Pro plan</p>
      </div>

      <Card className="mb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display font-bold text-slate-900">Current plan</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {isPro ? "Pro — $8/month" : "Free — 5% platform fee"}
            </p>
          </div>
          <Badge variant={isPro ? "emerald" : "default"}>
            {isPro ? "Pro" : "Free"}
          </Badge>
        </div>

        {isPro ? (
          <div>
            <p className="text-sm text-emerald-700 font-medium">
              You&apos;re on Pro — 0% platform fees on all transactions.
            </p>
            {creator.stripe_subscription_id && (
              <div className="mt-4">
                <a
                  href="/api/stripe/portal"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Manage billing / Cancel plan
                </a>
              </div>
            )}
          </div>
        ) : (
          <div>
            <p className="text-sm text-slate-600 mb-4">
              Upgrade to Pro for 0% platform fees. At $160+/month in support, Pro pays for itself.
            </p>
            <a
              href="/api/stripe/portal?upgrade=true"
              className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            >
              <Sparkles size={16} aria-hidden="true" />
              Upgrade to Pro — $8/month
            </a>
          </div>
        )}
      </Card>

      {!isPro && (
        <Card>
          <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Sparkles size={16} className="text-indigo-500" aria-hidden="true" />
            What you get with Pro
          </h2>
          <ul className="space-y-2" role="list">
            {proFeatures.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle size={15} className="text-emerald-500 shrink-0" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}

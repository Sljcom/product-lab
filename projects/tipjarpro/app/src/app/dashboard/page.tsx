import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { DollarSign, Users, TrendingUp, ExternalLink, Plus, Sparkles } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import EmptyDashboard from "@/components/illustrations/EmptyDashboard";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: creator } = await supabase
    .from("creators")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!creator) redirect("/onboarding");

  // Fetch stats
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  const [{ count: activeSubscribers }, tipsResult] = await Promise.all([
    supabase
      .from("subscriptions")
      .select("*", { count: "exact", head: true })
      .eq("creator_id", user.id)
      .eq("status", "active"),
    supabase
      .from("tips")
      .select("amount")
      .eq("creator_id", user.id)
      .gte("created_at", monthStart),
  ]);

  const monthlyTipTotal =
    tipsResult.data?.reduce((sum, t) => sum + t.amount, 0) ?? 0;

  const stats = [
    {
      label: "Active supporters",
      value: (activeSubscribers ?? 0).toString(),
      icon: Users,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Tips this month",
      value: `$${monthlyTipTotal.toFixed(0)}`,
      icon: DollarSign,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
  ];

  const hasActivity = (activeSubscribers ?? 0) > 0 || monthlyTipTotal > 0;

  return (
    <div>
      {/* Page header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-slate-900">
            Welcome back{creator.display_name ? `, ${creator.display_name.split(" ")[0]}` : ""}
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Your support page is live at{" "}
            <a
              href={`/${creator.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline font-medium inline-flex items-center gap-1"
            >
              tipjar.pro/{creator.slug}
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          </p>
        </div>
        {creator.plan === "free" && (
          <Badge variant="indigo">Free plan</Badge>
        )}
        {creator.plan === "pro" && (
          <Badge variant="emerald">Pro</Badge>
        )}
      </div>

      {/* Share panel */}
      <Card className="mb-6 bg-gradient-to-r from-indigo-50 to-indigo-100/50 border-indigo-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-1">
            <p className="text-sm font-semibold text-indigo-900 mb-1">Share your page</p>
            <p className="text-xs text-indigo-600 font-mono bg-white/60 px-3 py-1.5 rounded-lg inline-block">
              {process.env.NEXT_PUBLIC_APP_URL ?? "tipjar.pro"}/{creator.slug}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Link
              href={`/${creator.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 bg-white border border-indigo-200 text-indigo-700 text-sm font-medium rounded-xl hover:bg-indigo-50 transition-colors"
            >
              <ExternalLink size={14} aria-hidden="true" />
              View page
            </Link>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label}>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center shrink-0`}>
                <Icon size={18} className={color} aria-hidden="true" />
              </div>
              <div>
                <p className="text-2xl font-mono font-bold text-slate-900">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty state or quick actions */}
      {!hasActivity ? (
        <Card>
          <div className="text-center py-8">
            <EmptyDashboard className="w-48 h-40 mx-auto mb-6" />
            <h2 className="text-lg font-display font-semibold text-slate-900 mb-2">
              Your page is ready — now share it!
            </h2>
            <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
              Add your page link to your social bio, mention it in your content,
              and watch your first supporters arrive.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/dashboard/tiers"
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
              >
                <Plus size={16} aria-hidden="true" />
                Add a support tier
              </Link>
              <Link
                href="/dashboard/posts"
                className="flex items-center justify-center gap-2 px-5 py-2.5 border border-slate-300 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-colors"
              >
                Write your first post
              </Link>
            </div>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp size={18} className="text-indigo-600" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">Quick actions</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <Link
              href="/dashboard/analytics"
              className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <TrendingUp size={18} className="text-indigo-600" aria-hidden="true" />
              <span className="text-sm font-medium text-slate-700">View analytics</span>
            </Link>
            <Link
              href="/dashboard/posts/new"
              className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <Plus size={18} className="text-indigo-600" aria-hidden="true" />
              <span className="text-sm font-medium text-slate-700">New post</span>
            </Link>
          </div>
        </Card>
      )}

      {/* Upgrade nudge for free plan */}
      {creator.plan === "free" && hasActivity && (
        <Card className="mt-6 border-amber-200 bg-amber-50">
          <div className="flex items-start gap-3">
            <Sparkles size={20} className="text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-amber-900">Upgrade to Pro and keep more</p>
              <p className="text-xs text-amber-700 mt-1">
                Pro creators pay $8/month and keep 100% of their earnings. At just $160/month in support, Pro pays for itself.
              </p>
            </div>
            <Link
              href="/dashboard/settings/subscription"
              className="shrink-0 px-3 py-1.5 bg-amber-600 text-white text-xs font-semibold rounded-lg hover:bg-amber-700 transition-colors"
            >
              Upgrade
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}

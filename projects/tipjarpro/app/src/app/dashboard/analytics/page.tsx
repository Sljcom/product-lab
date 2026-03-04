import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import { TrendingUp, Users, DollarSign, Eye } from "lucide-react";

export default async function AnalyticsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: creator } = await supabase
    .from("creators")
    .select("id, plan, display_name")
    .eq("id", user.id)
    .single();

  if (!creator) redirect("/onboarding");

  // Last 30 days
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString();

  const [
    { count: pageViews30d },
    { count: totalSupporters },
    tipsResult,
  ] = await Promise.all([
    supabase
      .from("page_views")
      .select("*", { count: "exact", head: true })
      .eq("creator_id", creator.id)
      .gte("viewed_at", thirtyDaysAgo),
    supabase
      .from("subscriptions")
      .select("*", { count: "exact", head: true })
      .eq("creator_id", creator.id)
      .eq("status", "active"),
    supabase
      .from("tips")
      .select("amount")
      .eq("creator_id", creator.id)
      .gte("created_at", monthStart),
  ]);

  const monthlyTips = tipsResult.data?.reduce((sum, t) => sum + Number(t.amount), 0) ?? 0;
  const conversionRate = (pageViews30d ?? 0) > 0
    ? (((totalSupporters ?? 0) / (pageViews30d ?? 1)) * 100).toFixed(1)
    : "0.0";

  const stats = [
    { label: "Page views (30d)", value: (pageViews30d ?? 0).toLocaleString(), icon: Eye, color: "text-slate-600", bg: "bg-slate-100" },
    { label: "Active supporters", value: (totalSupporters ?? 0).toString(), icon: Users, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Tips this month", value: `$${monthlyTips.toFixed(0)}`, icon: DollarSign, color: "text-amber-600", bg: "bg-amber-100" },
    { label: "Conversion rate", value: `${conversionRate}%`, icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  const isPro = creator.plan === "pro";

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-slate-900">Analytics</h1>
        <p className="text-slate-500 text-sm mt-1">Track your support page performance</p>
      </div>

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

      {!isPro && (
        <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
              <TrendingUp size={20} className="text-amber-600" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display font-bold text-amber-900">Full analytics on Pro</h2>
              <p className="text-sm text-amber-700 mt-1">
                Upgrade to Pro to unlock detailed conversion funnels, referral source breakdown, earnings trend charts, and month-over-month comparisons.
              </p>
              <a
                href="/dashboard/settings/subscription"
                className="inline-block mt-3 text-sm font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 px-4 py-2 rounded-xl transition-colors"
              >
                Upgrade to Pro — $8/month
              </a>
            </div>
          </div>
        </Card>
      )}

      {isPro && (
        <Card>
          <h2 className="font-semibold text-slate-900 mb-4">Recent page views (30 days)</h2>
          <p className="text-sm text-slate-500 text-center py-8">
            Detailed charts will appear after your first 100 page views.
          </p>
        </Card>
      )}
    </div>
  );
}

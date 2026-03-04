import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import { CheckCircle, AlertCircle, ExternalLink } from "lucide-react";

export default async function PaymentsSettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: creator } = await supabase
    .from("creators")
    .select("stripe_account_id, display_name")
    .eq("id", user.id)
    .single();

  if (!creator) redirect("/onboarding");

  const isConnected = !!creator.stripe_account_id;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-slate-900">Payment settings</h1>
        <p className="text-slate-500 text-sm mt-1">Connect Stripe to receive payments from your supporters</p>
      </div>

      <Card>
        <div className="flex items-start gap-4">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isConnected ? "bg-emerald-50" : "bg-slate-100"}`}>
            {isConnected
              ? <CheckCircle size={20} className="text-emerald-500" aria-hidden="true" />
              : <AlertCircle size={20} className="text-slate-400" aria-hidden="true" />}
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-slate-900">
              Stripe Connect — {isConnected ? "Connected" : "Not connected"}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {isConnected
                ? "Your Stripe account is connected. Tips and subscription payments go directly to your Stripe dashboard."
                : "Connect Stripe Express to receive payments. Your supporters pay through Stripe — funds land in your bank account after a 2-day payout delay."}
            </p>
            {isConnected && (
              <p className="text-xs text-slate-400 mt-2">Account ID: {creator.stripe_account_id}</p>
            )}
          </div>
        </div>

        <div className="mt-5">
          {isConnected ? (
            <a
              href="/api/stripe/connect"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-colors"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Open Stripe dashboard
            </a>
          ) : (
            <a
              href="/api/stripe/connect"
              className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Connect Stripe Express
            </a>
          )}
        </div>
      </Card>

      <Card className="mt-4 border-slate-100 bg-slate-50">
        <h2 className="font-semibold text-slate-700 text-sm mb-2">How payments work</h2>
        <ul className="space-y-1.5 text-xs text-slate-500" role="list">
          <li>• Supporters pay through Stripe — we never hold your money</li>
          <li>• <strong>Free plan:</strong> 5% platform fee + Stripe processing (~2.9% + 30¢) deducted per transaction</li>
          <li>• <strong>Pro plan:</strong> 0% platform fee — only Stripe processing fees apply</li>
          <li>• Payouts hit your bank account within 2 business days</li>
          <li>• Stripe handles all tax forms (1099-K where required)</li>
        </ul>
      </Card>
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle, Star, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Upgrade to Pro" };

const PRO_FEATURES = [
  "Unlimited income sources",
  "PDF Schedule C report export",
  "Quarterly payment reminders (email)",
  "Priority email support",
  "Full data export (GDPR)",
];

export default function UpgradePage() {
  return (
    <div className="page-container max-w-lg mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-gig-light mb-4">
          <Star size={24} className="text-amber-gig" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Upgrade to GigLedger Pro</h1>
        <p className="text-gray-500">Everything you need to take gig work seriously.</p>
      </div>

      <Card className="mb-5">
        <div className="text-center mb-5">
          <div className="text-4xl font-bold text-gray-900 font-mono">$5</div>
          <p className="text-gray-400 text-sm mt-1">per month · or $45/year (save 25%)</p>
        </div>

        <ul className="space-y-3 mb-6">
          {PRO_FEATURES.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-sm text-gray-700">
              <CheckCircle size={16} className="text-sage shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <Link
          href="/api/stripe/checkout"
          className="flex items-center justify-center gap-2 w-full bg-sage text-white font-semibold py-3 rounded-xl hover:bg-sage-dark transition-colors"
        >
          Start 14-day free trial
          <ArrowRight size={18} />
        </Link>
        <p className="text-xs text-gray-400 text-center mt-3">No credit card required during trial</p>
      </Card>

      <p className="text-center text-sm text-gray-500">
        Already on Pro?{" "}
        <Link href="/api/stripe/portal" className="text-sage font-medium hover:underline">
          Manage billing
        </Link>
      </p>
    </div>
  );
}

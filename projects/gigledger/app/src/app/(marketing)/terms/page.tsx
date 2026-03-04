import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "GigLedger terms of service.",
};

export default function TermsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
      <p className="text-gray-500 mb-10 text-sm">Last updated: February 2026</p>

      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Acceptance of terms</h2>
          <p className="text-gray-600">By using GigLedger, you agree to these terms. If you do not agree, do not use the service.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Not tax advice</h2>
          <p className="text-gray-600">GigLedger provides tax estimates for informational purposes only. The estimates are based on simplified calculations and may not reflect your actual tax liability. Always consult a qualified tax professional for official tax advice. GigLedger is not responsible for any tax underpayments or penalties.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Account responsibilities</h2>
          <p className="text-gray-600">You are responsible for maintaining the security of your account and the accuracy of the data you enter. Do not share your credentials.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Subscriptions and billing</h2>
          <p className="text-gray-600">Pro subscriptions are billed monthly or annually. You may cancel at any time via Settings &rarr; Billing. Cancellations take effect at the end of the current billing period. No refunds for partial billing periods.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Termination</h2>
          <p className="text-gray-600">You may delete your account at any time. We may terminate accounts that violate these terms.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Limitation of liability</h2>
          <p className="text-gray-600">GigLedger is provided as-is. We are not liable for any financial losses resulting from use of the service, including tax calculation errors.</p>
        </section>
      </div>
    </div>
  );
}

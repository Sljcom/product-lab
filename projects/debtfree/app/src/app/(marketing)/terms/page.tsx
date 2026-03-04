import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">Terms of Service</h1>
      <p className="mb-4 text-sm text-gray-500">Last updated: February 2026</p>

      <div className="space-y-6 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="text-lg font-bold text-gray-900">Service Description</h2>
          <p>
            DebtFree is a debt tracking and payoff planning tool. It helps you visualize your
            debt payoff journey, compare strategies, and celebrate milestones. DebtFree is
            <strong> not</strong> a financial advisor, lender, or debt management service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">Not Financial Advice</h2>
          <p>
            The calculations, strategies, and information provided by DebtFree are for
            informational and educational purposes only. They should not be considered
            financial advice. Always consult a qualified financial professional before
            making financial decisions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">Accounts</h2>
          <p>
            You are responsible for maintaining the security of your account. Use a strong
            password and don&apos;t share your credentials. You must be at least 13 years old
            to use this service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">Payments &amp; Refunds</h2>
          <p>
            Pro subscriptions are billed monthly or annually. Lifetime purchases are one-time
            payments. Refunds are available within 14 days of purchase. Contact support
            to request a refund.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">Cancellation</h2>
          <p>
            You can cancel your subscription at any time from Settings. Your Pro features
            remain active until the end of your current billing period.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">Data Accuracy</h2>
          <p>
            Debt calculations are based on the information you provide. DebtFree does not
            verify balances, interest rates, or payment amounts. Actual results may vary
            based on creditor policies, payment timing, and other factors.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">Contact</h2>
          <p>
            Questions? Email <strong>support@debtfree.app</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}

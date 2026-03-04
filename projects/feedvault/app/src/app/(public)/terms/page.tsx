export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
      <p className="text-sm text-gray-500 mb-10">Last updated: February 2026</p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Acceptable use</h2>
          <p className="text-gray-700 leading-relaxed">
            You may use FeedVault for personal, lawful purposes. You agree not to:
          </p>
          <ul className="mt-3 space-y-1 text-gray-700 list-disc pl-5">
            <li>Use the service to distribute spam or unsolicited communications</li>
            <li>Attempt to scrape, crawl, or extract data from FeedVault at scale</li>
            <li>Abuse, harass, or harm other users</li>
            <li>Attempt to bypass security measures or access accounts you don&apos;t own</li>
            <li>Use the service for any illegal purpose</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Your content</h2>
          <p className="text-gray-700 leading-relaxed">
            You own all content you save to FeedVault — your feeds, bookmarks, highlights, and notes.
            We do not claim any ownership over your content. By using FeedVault, you grant us a limited
            license to store and process your content solely for the purpose of providing the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Our service</h2>
          <p className="text-gray-700 leading-relaxed">
            We will make reasonable efforts to maintain availability and data integrity. We reserve the right
            to modify or discontinue the service with at least 30 days notice to registered users.
            We will provide data export capabilities so you can take your data with you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Payments</h2>
          <p className="text-gray-700 leading-relaxed">
            Paid subscriptions are processed by Stripe. Subscriptions renew automatically and can be
            cancelled at any time via Settings. We offer refunds within 7 days of payment for new
            subscriptions. After 7 days, refunds are not available for the current billing period.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Limitation of liability</h2>
          <p className="text-gray-700 leading-relaxed">
            FeedVault is provided &quot;as is&quot; without warranties of any kind. To the maximum extent
            permitted by law, we shall not be liable for any indirect, incidental, or consequential damages
            arising from your use of the service. Our total liability shall not exceed the amount you paid
            us in the 12 months preceding the claim.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Contact</h2>
          <p className="text-gray-700 leading-relaxed">
            For legal matters, contact us at{" "}
            <a href="mailto:legal@feedvault.app" className="text-indigo-600 hover:underline">
              legal@feedvault.app
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

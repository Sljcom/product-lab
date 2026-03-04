export function TermsOfService() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">
        Terms of Service
      </h1>
      <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
        <p>
          <strong>Last updated:</strong> February 2026
        </p>

        <section>
          <h2 className="text-xl font-bold text-gray-900">1. Service</h2>
          <p>
            SkillSprint is a web application that provides gamified
            micro-learning for practical life skills. By using SkillSprint, you
            agree to these terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">2. Accounts</h2>
          <p>
            You must provide accurate information when creating an account. You
            are responsible for maintaining the security of your account
            credentials.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">3. Free & Pro Tiers</h2>
          <p>
            The free tier includes access to up to 3 active sprints at a time.
            The Pro tier ($3.99/month or $29.99/year) provides unlimited sprints,
            ad-free experience, and additional features. Subscriptions are
            processed through Stripe and can be cancelled at any time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">4. Content</h2>
          <p>
            Sprint content is provided for educational purposes only. While we
            strive for accuracy, SkillSprint content should not be considered
            professional advice. For medical, legal, or financial decisions,
            consult qualified professionals.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">
            5. Acceptable Use
          </h2>
          <p>You agree not to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Use the service for any illegal purpose</li>
            <li>Attempt to access other users&apos; data</li>
            <li>Reverse engineer or scrape the service</li>
            <li>Create multiple accounts to circumvent free tier limits</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">6. Termination</h2>
          <p>
            You can delete your account at any time from Settings. We reserve
            the right to suspend or terminate accounts that violate these terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">7. Liability</h2>
          <p>
            SkillSprint is provided &quot;as is&quot; without warranty. We are not liable
            for any damages arising from your use of the service.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">8. Contact</h2>
          <p>
            For questions about these terms, email us at{" "}
            <strong>legal@skillsprint.app</strong>
          </p>
        </section>
      </div>
    </div>
  );
}

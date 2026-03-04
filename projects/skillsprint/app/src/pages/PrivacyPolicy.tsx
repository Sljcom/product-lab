export function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Privacy Policy</h1>
      <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
        <p>
          <strong>Last updated:</strong> February 2026
        </p>

        <section>
          <h2 className="text-xl font-bold text-gray-900">
            What Data We Collect
          </h2>
          <p>We collect only what&apos;s necessary to provide the SkillSprint service:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Account data:</strong> Email address, display name, and
              authentication credentials (managed by Supabase Auth)
            </li>
            <li>
              <strong>Learning progress:</strong> Which sprints you&apos;ve started,
              cards reviewed, quiz results, XP earned, and streak data
            </li>
            <li>
              <strong>Subscription data:</strong> If you subscribe to Pro, Stripe
              handles payment processing. We store only your Stripe customer ID.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">
            How We Use Your Data
          </h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>To provide the learning experience and track your progress</li>
            <li>To calculate streaks, XP, and levels</li>
            <li>To process Pro subscriptions</li>
            <li>To improve the service (aggregated, anonymized analytics only with your consent)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">
            Cookies & Storage
          </h2>
          <p>
            <strong>Essential cookies/storage:</strong> Authentication session
            tokens are required for the app to function. These are set
            automatically.
          </p>
          <p>
            <strong>Analytics:</strong> We only load analytics tools after you
            give explicit consent via our cookie banner. You can change your
            preferences at any time in Settings &gt; Privacy.
          </p>
          <p>
            We do not use marketing or advertising cookies. We do not sell your data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">Your Rights</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Access & Export:</strong> You can export all your data at
              any time from Settings &gt; Data &gt; Export My Data
            </li>
            <li>
              <strong>Deletion:</strong> You can permanently delete your account
              and all associated data from Settings &gt; Data &gt; Delete Account
            </li>
            <li>
              <strong>Correction:</strong> You can update your display name and
              email in Settings &gt; Profile
            </li>
            <li>
              <strong>Cookie preferences:</strong> You can update your cookie
              preferences at any time in Settings &gt; Privacy
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">Data Storage</h2>
          <p>
            Your data is stored securely in Supabase (PostgreSQL) with
            row-level security policies. All data is transmitted over HTTPS.
            Payment data is handled entirely by Stripe and never touches our
            servers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">Third Parties</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong>Supabase:</strong> Database and authentication</li>
            <li><strong>Stripe:</strong> Payment processing (Pro subscriptions only)</li>
            <li><strong>Vercel:</strong> Hosting</li>
          </ul>
          <p>We do not share your personal data with any other third parties.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-900">Contact</h2>
          <p>
            For privacy questions, email us at{" "}
            <strong>privacy@skillsprint.app</strong>
          </p>
        </section>
      </div>
    </div>
  );
}

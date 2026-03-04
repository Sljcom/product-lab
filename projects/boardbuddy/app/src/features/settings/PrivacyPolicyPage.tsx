import PageContainer from "@/components/layout/PageContainer";

function PrivacyPolicyPage() {
  return (
    <PageContainer narrow>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">
        Privacy Policy
      </h1>

      <div className="prose prose-slate max-w-none space-y-6 text-slate-700">
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            What We Collect
          </h2>
          <p>BoardBuddy collects minimal data to provide the service:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Game room data:</strong> Game names, player display names,
              colors, and scores. This data is temporary and expires after 4
              hours of inactivity.
            </li>
            <li>
              <strong>Account data (optional):</strong> If you create an account,
              we store your email address, display name, and game history.
            </li>
            <li>
              <strong>Session identifier:</strong> A random ID stored in your
              browser&apos;s session storage to reconnect you to game rooms. This
              is cleared when you close the tab.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            How We Store Data
          </h2>
          <p>
            All data is stored in Supabase (PostgreSQL) with encryption at rest
            and in transit. Active game rooms expire and are deleted after 4
            hours of inactivity. Account data is retained until you delete your
            account.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            Cookies &amp; Storage
          </h2>
          <p>
            BoardBuddy uses sessionStorage for your session identifier (essential
            for the service to work). We use localStorage for your cookie consent
            preference. We do not use tracking cookies, analytics, or marketing
            cookies.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            Third-Party Sharing
          </h2>
          <p>
            We do not share, sell, or transfer your data to any third parties.
            Our infrastructure provider (Supabase) processes data on our behalf
            in accordance with their privacy policy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">Your Rights</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Delete your account:</strong> Go to Settings &gt; Delete
              Account. This permanently removes all your data.
            </li>
            <li>
              <strong>Export your data:</strong> Go to Settings &gt; Export Data
              to download a JSON file of your game history.
            </li>
            <li>
              <strong>Cookie preferences:</strong> You can change your cookie
              preferences at any time using the cookie settings.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">Contact</h2>
          <p>
            For privacy questions or data requests, please contact us through our
            GitHub repository.
          </p>
        </section>

        <p className="text-sm text-slate-400">
          Last updated: February 2026
        </p>
      </div>
    </PageContainer>
  );
}

export default PrivacyPolicyPage;

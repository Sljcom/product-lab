export function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <div className="space-y-6 text-sm text-text-secondary leading-relaxed">
        <p className="text-text-primary">
          Last updated: February 2026. PolyDuel respects your privacy. This
          policy explains what data we collect, how we use it, and your rights.
        </p>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            What We Collect
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Account data (optional):</strong> Email address and
              username, only if you create an account.
            </li>
            <li>
              <strong>Game data:</strong> Match scores, daily challenge results,
              and gameplay statistics tied to your account.
            </li>
            <li>
              <strong>Essential cookies:</strong> Session management and
              authentication tokens.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            What We Don&apos;t Collect
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>No tracking cookies without your consent</li>
            <li>No selling or sharing data with third parties</li>
            <li>No unnecessary personal information</li>
            <li>No behavioral tracking or fingerprinting</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            Cookies
          </h2>
          <p>
            We use essential cookies for authentication and session management.
            Analytics cookies are only loaded after you explicitly consent via
            our cookie banner. You can change your cookie preferences at any
            time.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            Your Rights
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Delete your data:</strong> You can delete your account and
              all associated data from your profile settings.
            </li>
            <li>
              <strong>Export your data:</strong> You can download all your data
              in JSON format from your profile settings.
            </li>
            <li>
              <strong>Withdraw consent:</strong> You can change your cookie
              preferences at any time.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            Data Storage
          </h2>
          <p>
            Your data is stored securely on Supabase (PostgreSQL) with
            encryption in transit (HTTPS). We retain game data as long as your
            account exists. Guest data is stored in your browser&apos;s session
            storage and is not persisted on our servers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text-primary mb-2">
            Contact
          </h2>
          <p>
            For privacy-related questions, please open an issue on our GitHub
            repository.
          </p>
        </section>
      </div>
    </div>
  );
}

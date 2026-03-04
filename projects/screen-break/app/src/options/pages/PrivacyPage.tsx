function PrivacyPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 font-heading text-2xl font-bold text-text">
        Privacy Policy
      </h1>

      <div className="space-y-6 rounded-xl border border-border bg-surface p-6 text-sm leading-relaxed text-text-secondary">
        <section>
          <h2 className="mb-2 font-heading text-base font-semibold text-text">
            The Short Version
          </h2>
          <p>
            ScreenBreak stores all data locally in your browser. Nothing is ever
            sent to a server. No cookies, no tracking, no analytics, no data
            collection. Period.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-base font-semibold text-text">
            What Data We Store
          </h2>
          <ul className="list-inside list-disc space-y-1">
            <li>
              <strong>Screen time data:</strong> Domain names you visit and how
              long you spend on each, categorized (work, social, entertainment,
              etc.)
            </li>
            <li>
              <strong>Break compliance:</strong> How many breaks were suggested
              and how many you took
            </li>
            <li>
              <strong>Focus sessions:</strong> When you started/ended focus
              sessions, which sites were blocked
            </li>
            <li>
              <strong>Settings:</strong> Your preferences (break interval, theme,
              blocked sites)
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-base font-semibold text-text">
            Where Data Is Stored
          </h2>
          <p>
            All data is stored in <code className="rounded bg-surface-hover px-1 py-0.5 text-xs">chrome.storage.local</code>,
            which is sandboxed to this extension on your device. It never leaves
            your browser. There are no servers, databases, or cloud services
            involved.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-base font-semibold text-text">
            What We DO NOT Do
          </h2>
          <ul className="list-inside list-disc space-y-1">
            <li>We do NOT send any data to any server</li>
            <li>We do NOT use cookies</li>
            <li>We do NOT use analytics (no Google Analytics, no Mixpanel, nothing)</li>
            <li>We do NOT track your browsing across sessions for advertising</li>
            <li>We do NOT sell, share, or transfer your data to anyone</li>
            <li>We do NOT create user accounts or require sign-up</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-base font-semibold text-text">
            Your Rights
          </h2>
          <ul className="list-inside list-disc space-y-1">
            <li>
              <strong>Export:</strong> You can export all your data at any time
              from Settings &rarr; Data &amp; Privacy &rarr; Export
            </li>
            <li>
              <strong>Delete:</strong> You can delete all your data at any time
              from Settings &rarr; Data &amp; Privacy &rarr; Delete All Data
            </li>
            <li>
              <strong>Control:</strong> You choose the data retention period
              (how long data is kept before automatic deletion)
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-base font-semibold text-text">
            Permissions Explained
          </h2>
          <ul className="list-inside list-disc space-y-1">
            <li>
              <strong>tabs:</strong> To track which tab is active and measure
              time spent per site
            </li>
            <li>
              <strong>notifications:</strong> To send you break reminders
            </li>
            <li>
              <strong>alarms:</strong> To schedule break reminders and focus
              session timers
            </li>
            <li>
              <strong>storage:</strong> To save your data locally
            </li>
            <li>
              <strong>activeTab:</strong> To read the current tab&apos;s URL for
              categorization
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-base font-semibold text-text">
            Premium Features
          </h2>
          <p>
            If you purchase ScreenBreak Premium, the only network call we make
            is a one-time license key verification to confirm your purchase.
            This sends only the license key — no browsing data, no personal
            information.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-base font-semibold text-text">
            Contact
          </h2>
          <p>
            Questions about privacy? Reach out at{" "}
            <span className="font-medium text-primary">
              privacy@screenbreak.app
            </span>
          </p>
        </section>

        <p className="text-xs text-text-muted">
          Last updated: February 2026
        </p>
      </div>
    </div>
  );
}

export default PrivacyPage;

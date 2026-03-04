export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <h1>Privacy Policy</h1>
        <p className="text-sm text-slate-500">Last updated: February 2026</p>

        <h2>What We Collect</h2>
        <ul>
          <li><strong>Account data:</strong> Email address for authentication.</li>
          <li><strong>Debt data:</strong> The debts and payments you enter manually. We never connect to your bank.</li>
          <li><strong>Usage data:</strong> Only with your explicit consent (analytics cookies).</li>
        </ul>

        <h2>How We Use Your Data</h2>
        <ul>
          <li>To provide the DebtFree service</li>
          <li>To calculate payoff strategies</li>
          <li>To track your milestones and badges</li>
        </ul>

        <h2>What We Don&apos;t Do</h2>
        <ul>
          <li>We never sell your data</li>
          <li>We never connect to your bank accounts</li>
          <li>We never share your data with advertisers</li>
          <li>We never track you without consent</li>
        </ul>

        <h2>Your Rights</h2>
        <ul>
          <li><strong>Export:</strong> Download all your data as JSON from Settings</li>
          <li><strong>Delete:</strong> Permanently delete your account and all data from Settings</li>
          <li><strong>Cookies:</strong> Manage cookie preferences anytime via the cookie banner</li>
        </ul>

        <h2>Data Storage</h2>
        <p>Your data is stored securely in Supabase (PostgreSQL) with row-level security. Data is encrypted in transit (HTTPS) and at rest.</p>

        <h2>Contact</h2>
        <p>Questions about privacy? Email privacy@debtfree.app</p>
      </div>
    </div>
  );
}

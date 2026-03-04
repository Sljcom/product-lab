import { PageContainer } from "@/components/layout/PageContainer";

export function PrivacyPolicyPage() {
  return (
    <PageContainer>
      <article className="prose prose-sm max-w-none">
        <h1>Privacy Policy</h1>
        <p className="text-sm text-gray-500">Last updated: February 2026</p>

        <h2>What We Collect</h2>
        <ul>
          <li><strong>Account info:</strong> Email, name, and avatar (required for account creation)</li>
          <li><strong>Trip data:</strong> Trip details, activities, votes, tasks, and expenses you create</li>
          <li><strong>Essential cookies:</strong> Session authentication only</li>
        </ul>

        <h2>What We Don't Collect</h2>
        <ul>
          <li>No GPS tracking or location history</li>
          <li>No analytics or behavior tracking (unless you opt in)</li>
          <li>No third-party ad trackers</li>
          <li>No selling of your data to anyone</li>
        </ul>

        <h2>How We Use Your Data</h2>
        <p>Your data is used solely to provide the TripKit service — trip planning, collaboration, and expense tracking. We don't use your data for advertising or sell it to third parties.</p>

        <h2>Data Storage</h2>
        <p>Data is stored securely in Supabase (PostgreSQL) with encryption in transit (HTTPS) and at rest. Your data is stored in Supabase's cloud infrastructure.</p>

        <h2>Your Rights</h2>
        <ul>
          <li><strong>Export:</strong> Download all your data anytime from Settings → Export Data</li>
          <li><strong>Delete:</strong> Delete your account and all data from Settings → Delete Account</li>
          <li><strong>Cookie preferences:</strong> Manage from the cookie consent banner (essential cookies only by default)</li>
        </ul>

        <h2>Cookies</h2>
        <p>We only use essential cookies for authentication. No tracking cookies are set without your explicit consent.</p>

        <h2>Contact</h2>
        <p>For privacy questions, contact us at privacy@tripkit.app</p>
      </article>
    </PageContainer>
  );
}

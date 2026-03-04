import type { Metadata } from 'next';
import PageContainer from '@/components/layout/PageContainer';

export const metadata: Metadata = {
  title: 'Privacy Policy — RentRadar',
  description: 'How RentRadar collects, uses, and protects your personal data.',
};

export default function PrivacyPage() {
  return (
    <PageContainer narrow>
      <div className="bg-white rounded-card border border-mist shadow-card p-8 md:p-12 prose prose-slate max-w-none">
        <h1>Privacy Policy</h1>
        <p className="lead">Last updated: February 2026</p>

        <p>
          RentRadar (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is committed to protecting your privacy. This policy explains how we collect, use, and protect your personal data.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li><strong>Account data:</strong> Email address (required for account creation)</li>
          <li><strong>Review content:</strong> Ratings, review text, and optional photos you submit</li>
          <li><strong>Lease verification documents:</strong> Uploaded to verify tenancy — deleted immediately after processing</li>
          <li><strong>Usage data:</strong> Pages visited and search queries (only with your consent)</li>
        </ul>

        <h2>What we do NOT collect</h2>
        <ul>
          <li>Your full name, phone number, or physical address</li>
          <li>Payment data (handled by Stripe — we never see your card details)</li>
          <li>Location data beyond your explicitly submitted review addresses</li>
          <li>Any information about your browsing outside of RentRadar</li>
        </ul>

        <h2>How we use your data</h2>
        <ul>
          <li>To publish your anonymous reviews (no personal details shown)</li>
          <li>To send you email notifications about your reviews</li>
          <li>To verify your tenancy (document deleted after verification)</li>
          <li>To improve the platform (aggregate analytics, only with consent)</li>
        </ul>

        <h2>Cookies</h2>
        <p>
          We use essential cookies only for authentication. We do not use advertising or tracking cookies. You will always be asked for consent before any optional cookies are set.
        </p>

        <h2>Your rights (GDPR)</h2>
        <ul>
          <li><strong>Access:</strong> Request a copy of all data we hold about you</li>
          <li><strong>Export:</strong> Download your data at any time from your account settings</li>
          <li><strong>Deletion:</strong> Delete your account and data from account settings</li>
          <li><strong>Correction:</strong> Update your email address in account settings</li>
          <li><strong>Objection:</strong> Opt out of any non-essential data processing</li>
        </ul>

        <h2>Data retention</h2>
        <p>
          We keep your account data for as long as your account is active. Lease verification documents are deleted immediately after processing. Anonymized review content (without user association) may be retained indefinitely to preserve the review record.
        </p>

        <h2>Contact</h2>
        <p>
          For privacy questions or to exercise your rights, contact us at: <strong>privacy@rentRadar.app</strong>
        </p>

        <h2 id="terms">Terms of Use</h2>
        <p>
          By using RentRadar you agree to submit only genuine reviews based on your actual tenancy experience. Fake, defamatory, or harassing reviews are prohibited and will be removed. We reserve the right to moderate and remove content that violates these terms.
        </p>
      </div>
    </PageContainer>
  );
}

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-pb-bg">
      <Navbar />
      <main className="flex-1 mx-auto max-w-2xl px-4 pt-28 pb-16">
        <h1 className="font-heading text-3xl font-bold text-pb-heading mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-pb-body">
          <p className="text-pb-muted">Last updated: February 17, 2026</p>

          <section>
            <h2 className="font-heading text-xl font-semibold text-pb-heading mb-2">What We Collect</h2>
            <p>We collect only what is necessary:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-pb-muted">
              <li><strong className="text-pb-body">Email address</strong> — if you create an account</li>
              <li><strong className="text-pb-body">Prompt content</strong> — the prompts you choose to save</li>
              <li><strong className="text-pb-body">Usage data</strong> — only with your explicit consent</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-pb-heading mb-2">Guest Mode</h2>
            <p className="text-pb-muted">
              If you use Promptbook without an account, your prompts are stored only in your browser's localStorage.
              We never see them. They disappear if you clear your browser cache.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-pb-heading mb-2">Cookies</h2>
            <p className="text-pb-muted">
              We use only essential cookies (for authentication sessions). We do not use tracking or advertising cookies.
              Analytics cookies are only set if you explicitly consent.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-pb-heading mb-2">Your Rights (GDPR)</h2>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-pb-muted">
              <li><strong className="text-pb-body">Export</strong> — download all your prompts as JSON in Settings</li>
              <li><strong className="text-pb-body">Delete</strong> — delete your account and all data in Settings</li>
              <li><strong className="text-pb-body">Access</strong> — your prompts are accessible whenever you are signed in</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-pb-heading mb-2">Data Storage</h2>
            <p className="text-pb-muted">
              Account data is stored in Supabase (PostgreSQL) with row-level security — only you can access your prompts.
              Data is encrypted in transit (HTTPS) and at rest.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-pb-heading mb-2">Contact</h2>
            <p className="text-pb-muted">
              Questions? Email us at{' '}
              <a href="mailto:privacy@promptbook.io" className="text-pb-violet-light hover:underline">
                privacy@promptbook.io
              </a>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

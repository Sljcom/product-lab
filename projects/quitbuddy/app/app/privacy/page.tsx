import Link from 'next/link';
import { Logo } from '@/illustrations/Logo';

export const metadata = {
  title: 'Privacy Policy — QuitBuddy',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <header className="bg-white border-b border-[#E8E4DE] px-4 h-14 flex items-center">
        <Link href="/">
          <Logo size="sm" />
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-12">
        <h1
          className="text-3xl font-light text-[#2D3142] mb-2"
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          Privacy Policy
        </h1>
        <p className="text-sm text-[#7A7F88] mb-10">
          Last updated: February 17, 2026
        </p>

        <div className="prose space-y-8 text-[#2D3142]">
          <section>
            <h2
              className="text-lg font-medium mb-3"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Our commitment to your privacy
            </h2>
            <p className="text-sm text-[#7A7F88] leading-relaxed">
              QuitBuddy is built for people in vulnerable moments. We take
              privacy extremely seriously. Our guiding principle: collect only
              what we absolutely need, never sell your data, and make it easy
              for you to leave.
            </p>
          </section>

          <section>
            <h2
              className="text-lg font-medium mb-3"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              What we collect
            </h2>
            <ul className="text-sm text-[#7A7F88] space-y-2 leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-[#2D3142]">Anonymous users:</strong>{' '}
                No data stored on our servers. Your habit progress is saved
                locally in your browser (localStorage) only.
              </li>
              <li>
                <strong className="text-[#2D3142]">Registered users:</strong>{' '}
                Username, email (optional), password (hashed by Supabase Auth,
                never stored in plaintext), habit names, quit dates, check-ins.
              </li>
              <li>
                <strong className="text-[#2D3142]">Analytics:</strong> We use
                Plausible Analytics — a privacy-first, GDPR-compliant tool that
                collects no personal data and uses no cookies. Only loaded with
                your consent.
              </li>
            </ul>
          </section>

          <section>
            <h2
              className="text-lg font-medium mb-3"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              What we never do
            </h2>
            <ul className="text-sm text-[#7A7F88] space-y-2 leading-relaxed list-disc list-inside">
              <li>We never sell your data to third parties</li>
              <li>We never show ads</li>
              <li>We never require your real name</li>
              <li>We never track you across other websites</li>
              <li>We never share your group posts publicly</li>
            </ul>
          </section>

          <section>
            <h2
              className="text-lg font-medium mb-3"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Data retention
            </h2>
            <p className="text-sm text-[#7A7F88] leading-relaxed">
              Your account data is kept while your account is active. You can
              delete your account at any time from your Profile page — this
              permanently removes all your data from our systems within 30 days.
            </p>
          </section>

          <section>
            <h2
              className="text-lg font-medium mb-3"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Your rights (GDPR)
            </h2>
            <ul className="text-sm text-[#7A7F88] space-y-2 leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-[#2D3142]">Access:</strong> Export
                your data anytime from your Profile page (CSV).
              </li>
              <li>
                <strong className="text-[#2D3142]">Deletion:</strong> Delete
                your account and all data from Profile → Delete account.
              </li>
              <li>
                <strong className="text-[#2D3142]">Portability:</strong> Your
                check-in history is available as a CSV export.
              </li>
            </ul>
          </section>

          <section>
            <h2
              className="text-lg font-medium mb-3"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Cookies and storage
            </h2>
            <p className="text-sm text-[#7A7F88] leading-relaxed mb-2">
              We use essential cookies for authentication (session management)
              only. These are required for the app to function and cannot be
              disabled if you are logged in.
            </p>
            <p className="text-sm text-[#7A7F88] leading-relaxed">
              Anonymous habit data is stored in your browser&apos;s localStorage.
              This is functional storage — it is never used for tracking.
              Clearing your browser data will clear this information.
            </p>
          </section>

          <section>
            <h2
              className="text-lg font-medium mb-3"
              style={{ fontFamily: 'Fraunces, serif' }}
            >
              Contact
            </h2>
            <p className="text-sm text-[#7A7F88] leading-relaxed">
              Privacy questions:{' '}
              <a
                href="mailto:privacy@quitbuddy.app"
                className="text-[#4A7C59] underline underline-offset-2"
              >
                privacy@quitbuddy.app
              </a>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

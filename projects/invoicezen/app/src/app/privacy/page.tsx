import Link from "next/link";
import { Logo } from "@/components/icons/Logo";
import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "InvoiceZen privacy policy — how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFC]">
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/"><Logo size="md" showText /></Link>
          <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Log in</Link>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: February 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-gray-700">
          <Section title="1. What We Collect">
            <p>We collect only what is necessary to provide the InvoiceZen service:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>Account data:</strong> Email address and password (hashed, never stored in plain text).</li>
              <li><strong>Business profile:</strong> Business name, address, phone, email, logo.</li>
              <li><strong>Client data:</strong> Names, emails, addresses, and phone numbers of your clients.</li>
              <li><strong>Invoice data:</strong> Line items, amounts, dates, payment status.</li>
              <li><strong>Usage data:</strong> Invoice count per month (to enforce free tier limits).</li>
            </ul>
            <p className="mt-2">We do <strong>not</strong> collect browsing history, device fingerprints, or behavioral tracking data.</p>
          </Section>

          <Section title="2. How We Use Your Data">
            <ul className="list-disc space-y-1 pl-5">
              <li>To provide the invoicing service (creating, sending, and tracking invoices).</li>
              <li>To authenticate your account and protect your data.</li>
              <li>To send invoice emails on your behalf to your clients.</li>
              <li>To display your revenue dashboard and business statistics.</li>
              <li>To enforce plan limits (free tier: 5 invoices/month).</li>
            </ul>
            <p className="mt-2">We never sell your data. We never use your data for advertising.</p>
          </Section>

          <Section title="3. Cookies & Storage">
            <p>We use the following types of storage:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>Essential cookies:</strong> Authentication session cookies. Required for the service to work.</li>
              <li><strong>Cookie consent state:</strong> Stored in localStorage to remember your preferences.</li>
              <li><strong>Analytics:</strong> Only loaded after you explicitly consent. We use privacy-first analytics.</li>
            </ul>
            <p className="mt-2">We do <strong>not</strong> use marketing cookies, retargeting pixels, or social media trackers.</p>
          </Section>

          <Section title="4. Data Storage & Security">
            <ul className="list-disc space-y-1 pl-5">
              <li>Data is stored in Supabase (PostgreSQL) with row-level security.</li>
              <li>All connections use HTTPS encryption.</li>
              <li>Passwords are hashed using bcrypt.</li>
              <li>Each user can only access their own data (enforced at the database level).</li>
              <li>Security headers applied (X-Frame-Options, CSP, etc.).</li>
            </ul>
          </Section>

          <Section title="5. Your Rights (GDPR)">
            <p>You have the right to:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>Access:</strong> View all your data in the app.</li>
              <li><strong>Export:</strong> Download all data as JSON from Settings.</li>
              <li><strong>Delete:</strong> Permanently delete your account from Settings.</li>
              <li><strong>Rectify:</strong> Edit your data at any time.</li>
              <li><strong>Withdraw consent:</strong> Change cookie preferences anytime.</li>
            </ul>
          </Section>

          <Section title="6. Data Retention">
            <ul className="list-disc space-y-1 pl-5">
              <li>Data is kept as long as your account is active.</li>
              <li>Deleted accounts are permanently removed within 30 days.</li>
            </ul>
          </Section>

          <Section title="7. Third-Party Services">
            <ul className="list-disc space-y-1 pl-5">
              <li><strong>Supabase:</strong> Database and authentication.</li>
              <li><strong>Vercel:</strong> Application hosting.</li>
              <li><strong>Resend:</strong> Transactional email delivery.</li>
            </ul>
          </Section>

          <Section title="8. Contact">
            <p>For privacy questions, email <strong>privacy@invoicezen.app</strong>.</p>
          </Section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

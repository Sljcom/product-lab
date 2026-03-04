import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/lib/constants";

/* ------------------------------------------------------------------ */
/*  Section helper                                                     */
/* ------------------------------------------------------------------ */

interface SectionProps {
  title: string;
  children: ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-xl font-bold text-surface-900">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-surface-700">
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page (rendered inside MarketingLayout)                             */
/* ------------------------------------------------------------------ */

function PrivacyPage() {
  return (
    <div className="px-4 py-12 sm:py-16">
      <article className="mx-auto max-w-3xl">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-surface-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-surface-400">
            Last updated: February 15, 2026
          </p>
        </header>

        <p className="leading-relaxed text-surface-700">
          DraftTable (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is
          committed to protecting your privacy. This Privacy Policy explains
          what data we collect, how we use it, and your rights regarding that
          data. By using DraftTable, you agree to the practices described
          below.
        </p>

        {/* 1. What We Collect */}
        <Section title="1. What Data We Collect">
          <p>
            We collect only the data necessary to provide and improve the
            DraftTable service:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-2">
            <li>
              <strong>Account information:</strong> Your email address and
              display name when you create an account. If you sign in via
              Google, we receive your name and email from Google.
            </li>
            <li>
              <strong>Campaign data:</strong> Campaign settings, world
              details, and session notes you create within DraftTable.
            </li>
            <li>
              <strong>Generated content:</strong> NPCs, encounters, loot
              tables, recaps, and other content generated through the service.
            </li>
            <li>
              <strong>Usage data:</strong> Basic analytics about how you
              interact with the application (only collected with your
              consent — see Cookies below).
            </li>
            <li>
              <strong>Payment information:</strong> If you upgrade to a paid
              plan, payment details are collected and processed by Stripe.
              We do not store your credit card number.
            </li>
          </ul>
        </Section>

        {/* 2. How We Use Data */}
        <Section title="2. How We Use Your Data">
          <ul className="list-inside list-disc space-y-2 pl-2">
            <li>
              <strong>Providing the service:</strong> Your account data is
              used to authenticate you and personalise your experience.
              Campaign data and generated content are stored so you can
              access them across sessions.
            </li>
            <li>
              <strong>AI content generation:</strong> When you request a
              generation, we send relevant campaign context and your prompt
              to our AI provider to produce the content. See section 4 for
              details on AI and your data.
            </li>
            <li>
              <strong>Improving the service:</strong> Aggregated, anonymised
              usage data helps us understand which features are used most
              and where we can improve.
            </li>
            <li>
              <strong>Communication:</strong> We may send you essential
              service emails (password resets, account changes). We will
              never send marketing emails without your explicit opt-in.
            </li>
          </ul>
        </Section>

        {/* 3. Cookies */}
        <Section title="3. Cookies &amp; Local Storage">
          <p>We use cookies and browser storage as follows:</p>
          <ul className="list-inside list-disc space-y-2 pl-2">
            <li>
              <strong>Essential cookies (no consent required):</strong>{" "}
              Authentication session tokens and CSRF protection. These are
              necessary for the service to function and cannot be disabled.
            </li>
            <li>
              <strong>Functional cookies (consent required):</strong>{" "}
              Preferences such as theme settings. Set only after you opt in
              via our cookie consent banner.
            </li>
            <li>
              <strong>Analytics cookies (consent required):</strong> If you
              opt in, we may use analytics cookies to understand how the
              application is used. These are only set after you give
              explicit consent.
            </li>
            <li>
              <strong>Local storage:</strong> We use browser local storage
              for functional purposes such as saving your cookie consent
              state. No tracking data is stored in local storage without
              your consent.
            </li>
          </ul>
          <p>
            You can change your cookie preferences at any time from the
            Privacy tab in your{" "}
            <Link
              to={ROUTES.settings}
              className="text-brand-600 hover:underline"
            >
              account settings
            </Link>
            .
          </p>
        </Section>

        {/* 4. AI & Your Data */}
        <Section title="4. AI &amp; Your Data">
          <p>
            DraftTable uses third-party AI services to generate RPG content.
            Here is how we handle your data in that context:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-2">
            <li>
              <strong>What is sent to AI providers:</strong> When you request
              a generation, we send your campaign context (system, tone,
              setting description, party details) and your specific prompt
              to the AI service. We do not send your email, payment
              information, or any data unrelated to the generation request.
            </li>
            <li>
              <strong>No training on your data:</strong> We use AI providers
              whose terms guarantee that customer data is not used to train
              or improve their models. Your creative content remains yours.
            </li>
            <li>
              <strong>Data minimisation:</strong> We send only the minimum
              context needed for a high-quality generation. Campaign data
              is summarised before being sent, not transmitted in full.
            </li>
            <li>
              <strong>Retention by AI providers:</strong> Our AI providers
              may retain inputs and outputs for a limited period (typically
              30 days) for abuse monitoring, after which they are deleted.
              They are not used for model training.
            </li>
          </ul>
        </Section>

        {/* 5. Third-Party Services */}
        <Section title="5. Third-Party Services">
          <ul className="list-inside list-disc space-y-2 pl-2">
            <li>
              <strong>Supabase:</strong> Database hosting and
              authentication. SOC 2 compliant.
            </li>
            <li>
              <strong>Stripe:</strong> Payment processing for paid plans.
              PCI DSS compliant. We never see or store your full card
              number.
            </li>
            <li>
              <strong>Vercel:</strong> Application hosting. Standard server
              logs may include IP addresses and are retained for a limited
              period.
            </li>
          </ul>
        </Section>

        {/* 6. Your Rights */}
        <Section title="6. Your Rights (GDPR)">
          <p>
            Under the GDPR and similar privacy regulations, you have the
            following rights:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-2">
            <li>
              <strong>Right to access:</strong> You can view all data we
              store about you in your account settings.
            </li>
            <li>
              <strong>Right to export:</strong> You can export your campaign
              data and generated content in JSON format from the Data tab
              in settings.
            </li>
            <li>
              <strong>Right to deletion:</strong> You can delete your
              account and all associated data from the Data tab in
              settings. Deletion is permanent and irreversible.
            </li>
            <li>
              <strong>Right to rectification:</strong> You can edit your
              account information and campaign data at any time.
            </li>
            <li>
              <strong>Right to withdraw consent:</strong> You can change
              your cookie preferences at any time. Withdrawing consent does
              not affect the lawfulness of processing before withdrawal.
            </li>
            <li>
              <strong>Right to object:</strong> You can object to processing
              of your data for analytics by declining analytics cookies.
            </li>
          </ul>
        </Section>

        {/* 7. Data Retention */}
        <Section title="7. Data Retention">
          <ul className="list-inside list-disc space-y-2 pl-2">
            <li>
              <strong>Account data:</strong> Retained while your account is
              active. Permanently removed within 30 days of account
              deletion.
            </li>
            <li>
              <strong>Campaign data &amp; content:</strong> Retained while
              your account is active. Deleted with the campaign or account.
            </li>
            <li>
              <strong>Analytics data:</strong> Aggregated and anonymised;
              may be retained indefinitely as it cannot be linked to you.
            </li>
            <li>
              <strong>Server logs:</strong> Retained for up to 30 days for
              security and debugging.
            </li>
          </ul>
        </Section>

        {/* 8. Security */}
        <Section title="8. Security">
          <p>
            We take reasonable measures to protect your data, including
            encryption in transit (HTTPS/TLS), encrypted database
            connections, secure authentication via Supabase Auth, and
            regular security reviews. No system is 100% secure and we
            cannot guarantee absolute security.
          </p>
        </Section>

        {/* 9. Children */}
        <Section title="9. Children's Privacy">
          <p>
            DraftTable is not intended for use by children under the age of
            16. We do not knowingly collect data from children. If you
            believe a child has provided us with personal data, please
            contact us and we will delete it promptly.
          </p>
        </Section>

        {/* 10. Changes */}
        <Section title="10. Changes to This Policy">
          <p>
            We may update this Privacy Policy from time to time. If we make
            significant changes, we will notify you via email or a prominent
            notice within the application. The &quot;Last updated&quot;
            date at the top reflects the most recent revision.
          </p>
        </Section>

        {/* 11. Contact */}
        <Section title="11. Contact Us">
          <p>
            If you have questions about this Privacy Policy or want to
            exercise your data rights, please contact us at:
          </p>
          <p className="mt-2">
            <a
              href="mailto:privacy@drafttable.app"
              className="font-medium text-brand-600 hover:text-brand-700 hover:underline"
            >
              privacy@drafttable.app
            </a>
          </p>
          <p className="mt-2 text-surface-500">
            We aim to respond to all privacy-related requests within 30
            days.
          </p>
        </Section>
      </article>
    </div>
  );
}

export default PrivacyPage;

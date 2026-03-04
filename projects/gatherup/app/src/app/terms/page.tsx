import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { APP_NAME } from "@/lib/constants";

export const metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16">
        <article className="prose prose-gray mx-auto max-w-3xl px-4">
          <h1>Terms of Service</h1>
          <p>Last updated: February 2026</p>

          <h2>1. Acceptance</h2>
          <p>
            By using {APP_NAME}, you agree to these terms. If you don&apos;t
            agree, please don&apos;t use the service.
          </p>

          <h2>2. The Service</h2>
          <p>
            {APP_NAME} provides event planning tools including event creation,
            RSVP collection, dietary preference tracking, potluck coordination,
            and event updates. The service is provided &quot;as is&quot; without
            warranties.
          </p>

          <h2>3. Accounts</h2>
          <p>
            Host accounts require a valid email address. You are responsible for
            keeping your account credentials secure. Guests do not need accounts
            to RSVP.
          </p>

          <h2>4. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the service for illegal purposes</li>
            <li>Send spam or unsolicited messages through the platform</li>
            <li>Attempt to access other users&apos; accounts or data</li>
            <li>
              Upload harmful content (malware, hate speech, explicit material)
            </li>
            <li>Abuse the service in ways that degrade performance for others</li>
          </ul>

          <h2>5. Content</h2>
          <p>
            You retain ownership of content you create (event descriptions,
            updates). By posting content, you grant {APP_NAME} a license to
            display it as part of the service.
          </p>

          <h2>6. Pricing</h2>
          <p>
            The free tier includes core event planning features. Premium
            features may be offered at additional cost with clear pricing
            displayed before purchase.
          </p>

          <h2>7. Termination</h2>
          <p>
            You can delete your account at any time from Settings. We may
            suspend accounts that violate these terms.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>
            {APP_NAME} is not liable for missed events, incorrect RSVPs, or
            dietary information inaccuracies. Always verify important details
            directly with your guests.
          </p>

          <h2>9. Changes</h2>
          <p>
            We may update these terms. Continued use after changes constitutes
            acceptance.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}

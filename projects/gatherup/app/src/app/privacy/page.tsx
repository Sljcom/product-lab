import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { APP_NAME } from "@/lib/constants";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16">
        <article className="prose prose-gray mx-auto max-w-3xl px-4">
          <h1>Privacy Policy</h1>
          <p>Last updated: February 2026</p>

          <h2>What We Collect</h2>
          <p>
            {APP_NAME} collects only the data necessary to provide our event
            planning service:
          </p>
          <ul>
            <li>
              <strong>Host accounts:</strong> Name, email address, and
              authentication credentials (password hash or OAuth token).
            </li>
            <li>
              <strong>Event data:</strong> Event title, description, date/time,
              location, theme, and potluck items.
            </li>
            <li>
              <strong>Guest RSVPs:</strong> Guest name, optional email, RSVP
              status, dietary preferences, and plus-one information.
            </li>
          </ul>

          <h2>How We Use Your Data</h2>
          <ul>
            <li>To provide the event planning and RSVP service</li>
            <li>To send event updates to guests who provided their email</li>
            <li>To display RSVP counts and dietary summaries to event hosts</li>
          </ul>
          <p>We do not sell, share, or rent your data to third parties.</p>

          <h2>Cookies & Local Storage</h2>
          <p>We use the following types of storage:</p>
          <ul>
            <li>
              <strong>Essential cookies:</strong> Authentication session cookies
              (set without consent as they are required for the service to
              function).
            </li>
            <li>
              <strong>Local storage:</strong> Guest name for return visits
              (functional — no consent needed), cookie consent preferences.
            </li>
            <li>
              <strong>Analytics:</strong> Only loaded after you explicitly
              consent via our cookie banner.
            </li>
          </ul>

          <h2>Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>
              <strong>Access your data:</strong> Export all your data as JSON
              from Settings.
            </li>
            <li>
              <strong>Delete your data:</strong> Delete your account and all
              associated data from Settings.
            </li>
            <li>
              <strong>Withdraw consent:</strong> Change your cookie preferences
              at any time from Settings or the cookie banner.
            </li>
          </ul>

          <h2>Data Retention</h2>
          <p>
            Event data is kept for 12 months after the event date, then
            automatically purged. Account data is kept until you delete your
            account. Guest RSVP data is deleted when the associated event is
            deleted.
          </p>

          <h2>Security</h2>
          <p>
            All data is transmitted over HTTPS. Passwords are hashed using
            industry-standard algorithms. Database access is controlled via Row
            Level Security policies. We do not store payment information.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy questions or data requests, email us at
            privacy@gatherup.app.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}

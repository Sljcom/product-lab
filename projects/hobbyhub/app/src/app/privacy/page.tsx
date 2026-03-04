import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-gray-500">
        Last updated: February 15, 2026
      </p>

      <div className="mt-10 space-y-10 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            What Data We Collect
          </h2>
          <p className="mt-3 leading-relaxed">
            HobbyHub collects the minimum amount of personal data needed to
            provide the service. When you create an account and use the platform,
            we may collect the following:
          </p>
          <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
            <li>
              <strong>Name</strong> — your display name, used to identify you to
              other members.
            </li>
            <li>
              <strong>Email address</strong> — used for authentication, event
              reminders, and essential account communications.
            </li>
            <li>
              <strong>Avatar image</strong> — an optional profile photo you
              choose to upload.
            </li>
            <li>
              <strong>Bio</strong> — an optional short description you write
              about yourself.
            </li>
            <li>
              <strong>Location</strong> — an optional city or region you provide
              to help match you with local groups.
            </li>
            <li>
              <strong>Group membership</strong> — which groups you join and your
              role within them.
            </li>
            <li>
              <strong>Event RSVPs</strong> — your attendance responses (going,
              maybe, not going) for events you interact with.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            How Your Data Is Stored
          </h2>
          <p className="mt-3 leading-relaxed">
            All data is stored in a PostgreSQL database hosted by Supabase. Data
            is encrypted at rest using AES-256 encryption and encrypted in
            transit using TLS 1.2 or higher. Our infrastructure is hosted in
            secure, SOC 2-compliant data centers.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            We Do Not Sell Your Data
          </h2>
          <p className="mt-3 leading-relaxed">
            Your personal data is never sold, rented, or shared with third
            parties for marketing or advertising purposes. We only share data
            with the service providers strictly necessary to operate HobbyHub
            (e.g., our database host and email delivery service), and they are
            bound by data processing agreements.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            How to Delete Your Data
          </h2>
          <p className="mt-3 leading-relaxed">
            You can delete your account and all associated data at any time from
            your{" "}
            <a href="/profile" className="text-blue-600 underline hover:text-blue-800">
              Profile Settings
            </a>{" "}
            page. Click the &quot;Delete Account&quot; button and confirm the
            action. This permanently removes your profile, group memberships,
            event RSVPs, and any other personal data from our systems. This
            action is irreversible.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            How to Export Your Data
          </h2>
          <p className="mt-3 leading-relaxed">
            You can export a copy of all your personal data at any time from
            your{" "}
            <a href="/profile" className="text-blue-600 underline hover:text-blue-800">
              Profile Settings
            </a>{" "}
            page. Click the &quot;Export My Data&quot; button to download a JSON
            file containing your profile, group memberships, events you created,
            and your RSVP history.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            Cookies
          </h2>
          <p className="mt-3 leading-relaxed">
            HobbyHub uses only essential cookies required for authentication and
            session management. We do not use tracking cookies, analytics
            cookies, or third-party advertising cookies. Because we use only
            essential cookies, no separate cookie consent is required for the
            site to function, though we display a consent banner for
            transparency.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            Contact
          </h2>
          <p className="mt-3 leading-relaxed">
            If you have questions about this privacy policy or how your data is
            handled, please contact us at{" "}
            <a
              href="mailto:privacy@hobbyhub.example.com"
              className="text-blue-600 underline hover:text-blue-800"
            >
              privacy@hobbyhub.example.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

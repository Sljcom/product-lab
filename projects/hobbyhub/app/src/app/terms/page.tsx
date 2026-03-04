import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm text-gray-500">
        Last updated: February 15, 2026
      </p>

      <div className="mt-10 space-y-10 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            1. Acceptance of Terms
          </h2>
          <p className="mt-3 leading-relaxed">
            By accessing or using HobbyHub (&quot;the Service&quot;), you agree
            to be bound by these Terms of Service. If you do not agree to these
            terms, you may not use the Service. We reserve the right to update
            these terms at any time. Continued use of the Service after changes
            constitutes acceptance of the updated terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            2. Use of Service
          </h2>
          <p className="mt-3 leading-relaxed">
            HobbyHub is a free community platform that allows users to create
            and join hobby groups, organize events, and manage RSVPs. You must
            be at least 16 years old to create an account. You are responsible
            for maintaining the security of your account credentials and for all
            activity that occurs under your account.
          </p>
          <p className="mt-3 leading-relaxed">
            The Service is provided free of charge for organizers and members.
            We reserve the right to introduce optional paid features in the
            future, but core group management and event features will remain
            free.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            3. User Content
          </h2>
          <p className="mt-3 leading-relaxed">
            You retain ownership of all content you create on HobbyHub,
            including group descriptions, event details, profile information,
            and any other text or images you upload. By posting content on the
            Service, you grant HobbyHub a non-exclusive, worldwide,
            royalty-free license to display and distribute that content solely
            for the purpose of operating and providing the Service.
          </p>
          <p className="mt-3 leading-relaxed">
            You are solely responsible for the content you post. Content must
            not violate any applicable laws or the rights of third parties.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            4. Prohibited Conduct
          </h2>
          <p className="mt-3 leading-relaxed">
            You agree not to use the Service to:
          </p>
          <ul className="mt-3 list-inside list-disc space-y-2 leading-relaxed">
            <li>
              Post content that is illegal, harmful, threatening, abusive,
              harassing, defamatory, vulgar, or otherwise objectionable.
            </li>
            <li>
              Impersonate any person or entity, or falsely represent your
              affiliation with a person or entity.
            </li>
            <li>
              Spam, solicit, or send unsolicited messages to other users.
            </li>
            <li>
              Upload malicious code, viruses, or any software intended to
              damage or interfere with the Service.
            </li>
            <li>
              Attempt to gain unauthorized access to other users&apos; accounts
              or to the Service&apos;s infrastructure.
            </li>
            <li>
              Scrape, crawl, or otherwise extract data from the Service in an
              automated manner without prior written permission.
            </li>
            <li>
              Use the Service for any commercial purpose not expressly
              permitted by these terms.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            5. Termination
          </h2>
          <p className="mt-3 leading-relaxed">
            You may delete your account at any time through your Profile
            Settings. Upon deletion, all your personal data will be permanently
            removed as described in our{" "}
            <a href="/privacy" className="text-blue-600 underline hover:text-blue-800">
              Privacy Policy
            </a>
            .
          </p>
          <p className="mt-3 leading-relaxed">
            We reserve the right to suspend or terminate your account if you
            violate these terms, engage in prohibited conduct, or if your use
            of the Service poses a risk to other users or the platform. We will
            make reasonable efforts to notify you before termination, except in
            cases of severe violations.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            6. Limitation of Liability
          </h2>
          <p className="mt-3 leading-relaxed">
            HobbyHub is provided &quot;as is&quot; and &quot;as available&quot;
            without warranties of any kind, either express or implied. We do
            not guarantee that the Service will be uninterrupted, secure, or
            error-free.
          </p>
          <p className="mt-3 leading-relaxed">
            To the fullest extent permitted by law, HobbyHub and its operators
            shall not be liable for any indirect, incidental, special,
            consequential, or punitive damages arising out of or related to
            your use of the Service. Our total liability for any claim related
            to the Service shall not exceed the amount you have paid us in the
            12 months preceding the claim (which, for free accounts, is zero).
          </p>
          <p className="mt-3 leading-relaxed">
            HobbyHub is a platform for organizing hobby groups and events. We
            are not responsible for the conduct of any user, the content of any
            group or event, or any interactions that occur between users,
            whether online or in person.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900">
            7. Contact
          </h2>
          <p className="mt-3 leading-relaxed">
            If you have questions about these terms, please contact us at{" "}
            <a
              href="mailto:legal@hobbyhub.example.com"
              className="text-blue-600 underline hover:text-blue-800"
            >
              legal@hobbyhub.example.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { APP_NAME } from "@/lib/constants";

function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <Link
        to="/"
        className="mb-8 block text-xl font-bold text-primary-600"
      >
        {APP_NAME}
      </Link>

      <h1 className="mb-6 text-3xl font-bold text-gray-900">
        Terms of Service
      </h1>

      <div className="prose prose-gray max-w-none space-y-6 text-sm text-gray-600">
        <p>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          1. Service Description
        </h2>
        <p>
          {APP_NAME} is a business management tool for solo freelancers,
          providing client management, proposals, contracts, invoicing, project
          tracking, and client portals.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          2. Account Responsibility
        </h2>
        <p>
          You are responsible for maintaining the confidentiality of your
          account credentials. You are responsible for all activities under your
          account.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          3. Acceptable Use
        </h2>
        <p>
          You agree not to use {APP_NAME} for any illegal or unauthorized
          purpose. You must not transmit any malicious code or attempt to gain
          unauthorized access to our systems.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          4. Data Ownership
        </h2>
        <p>
          You own all data you enter into {APP_NAME}. We do not claim any
          ownership rights over your content. You can export or delete your data
          at any time.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          5. Service Availability
        </h2>
        <p>
          We strive to maintain high availability but do not guarantee
          uninterrupted service. We are not liable for any downtime or data loss.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          6. Limitation of Liability
        </h2>
        <p>
          {APP_NAME} is provided &quot;as is&quot; without warranties of any kind. We
          are not liable for any indirect, incidental, or consequential damages.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">
          7. Changes to Terms
        </h2>
        <p>
          We may update these terms from time to time. Continued use of the
          service constitutes acceptance of updated terms.
        </p>

        <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
        <p>
          For questions about these terms, contact us at legal@freelancerkit.app.
        </p>
      </div>
    </div>
  );
}

export default TermsPage;

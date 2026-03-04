import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl text-ink mb-8">Terms of Service</h1>
      <div className="prose prose-slate max-w-none space-y-6 text-charcoal text-sm leading-relaxed">
        <p>Last updated: February 22, 2026</p>

        <h2 className="font-serif text-xl text-ink mt-8">1. Service Description</h2>
        <p>
          PassportForge provides a platform for creating Digital Product Passports (DPPs)
          for small brands and artisan makers. Our tool helps you create EU-compliant
          product documentation accessible via QR codes.
        </p>

        <h2 className="font-serif text-xl text-ink mt-8">2. Accounts</h2>
        <p>
          You are responsible for maintaining the security of your account. You must
          provide accurate information when creating your account and keep it updated.
        </p>

        <h2 className="font-serif text-xl text-ink mt-8">3. Free and Paid Plans</h2>
        <p>
          The free plan includes up to 10 product passports. Paid plans (Pro and Studio)
          offer additional features and are billed monthly or annually via Stripe.
          You can cancel your subscription at any time.
        </p>

        <h2 className="font-serif text-xl text-ink mt-8">4. Your Content</h2>
        <p>
          You retain ownership of all content you upload (photos, descriptions, product
          data). By uploading content, you grant us a license to display it on your
          product passport pages as part of our service.
        </p>

        <h2 className="font-serif text-xl text-ink mt-8">5. Compliance Disclaimer</h2>
        <p>
          PassportForge assists with creating Digital Product Passports, but we do not
          guarantee regulatory compliance. The ESPR validation tool provides guidance
          based on publicly available requirements. You are responsible for ensuring
          your products meet all applicable regulations.
        </p>

        <h2 className="font-serif text-xl text-ink mt-8">6. Acceptable Use</h2>
        <p>You agree not to:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Upload false or misleading product information</li>
          <li>Use the service for counterfeit goods</li>
          <li>Attempt to circumvent security measures</li>
          <li>Abuse the service in any way that harms other users</li>
        </ul>

        <h2 className="font-serif text-xl text-ink mt-8">7. Limitation of Liability</h2>
        <p>
          PassportForge is provided &ldquo;as is&rdquo; without warranty. We are not liable for
          indirect, incidental, or consequential damages arising from your use of the
          service.
        </p>

        <h2 className="font-serif text-xl text-ink mt-8">8. Contact</h2>
        <p>
          For questions about these terms, email:{" "}
          <a href="mailto:legal@passportforge.com" className="text-forge-blue hover:underline">
            legal@passportforge.com
          </a>
        </p>
      </div>
    </div>
  );
}

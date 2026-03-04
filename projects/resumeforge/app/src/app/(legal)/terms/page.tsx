import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "ResumeForge terms of service.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Terms of Service</h1>
      <p className="mb-6 text-sm text-gray-500">Last updated: February 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-gray-900">1. Service Description</h2>
          <p className="text-gray-600">
            ResumeForge is an AI-powered resume tailoring tool that helps job seekers optimize
            their resumes for specific job descriptions. We provide automated keyword matching,
            resume rewriting suggestions, and ATS compatibility scoring.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">2. Acceptable Use</h2>
          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            <li>You must provide accurate resume information — do not fabricate experience, skills, or qualifications</li>
            <li>The AI may suggest reframing your experience but will not add false information</li>
            <li>You are responsible for reviewing and verifying the tailored output before submitting to employers</li>
            <li>Do not use the service for spam, fraud, or deceptive purposes</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">3. Free and Paid Tiers</h2>
          <p className="text-gray-600">
            Free users get 3 resume tailorings per month. Pro subscribers get unlimited tailorings.
            We reserve the right to adjust free tier limits with reasonable notice.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">4. Payments & Refunds</h2>
          <p className="text-gray-600">
            Pro subscriptions are billed monthly or annually via Stripe. Lifetime purchases are
            one-time payments. We offer a 7-day money-back guarantee on all paid plans. Cancel
            anytime from your account settings.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">5. AI Disclaimer</h2>
          <p className="text-gray-600">
            Our AI provides suggestions based on pattern matching between your resume and the job
            description. While we strive for accuracy, the output should be treated as a starting
            point. Always review the tailored resume before submitting it. We are not responsible
            for the outcome of job applications.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">6. Intellectual Property</h2>
          <p className="text-gray-600">
            Your resume content remains yours. We do not claim ownership of any content you
            upload or generate through our service. We do not use your data to train AI models.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">7. Limitation of Liability</h2>
          <p className="text-gray-600">
            ResumeForge is provided &quot;as is&quot; without warranty. We are not liable for job
            application outcomes, data loss beyond our control, or service interruptions. Our
            maximum liability is limited to the amount you paid for the service.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">8. Changes to Terms</h2>
          <p className="text-gray-600">
            We may update these terms with reasonable notice. Continued use of the service
            constitutes acceptance of updated terms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-900">9. Contact</h2>
          <p className="text-gray-600">
            For questions about these terms, contact us at support@resumeforge.app.
          </p>
        </section>
      </div>
    </div>
  );
}

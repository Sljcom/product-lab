import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Privacy Policy</h1>
        <div className="prose prose-gray max-w-none">
          <p className="text-sm text-gray-500">Last updated: February 16, 2026</p>

          <h2>What We Collect</h2>
          <p>When you create an account, we collect:</p>
          <ul>
            <li><strong>Account information:</strong> name, email address, and password (hashed)</li>
            <li><strong>Profile information:</strong> display name, bio, and avatar (optional)</li>
            <li><strong>Content you create:</strong> posts, comments, events, resources, and RSVPs</li>
          </ul>

          <h2>How We Use Your Data</h2>
          <ul>
            <li>To provide and operate the NestCircle service</li>
            <li>To send email notifications you have opted into (new posts, events, reminders)</li>
            <li>To improve the service based on usage patterns (only with your consent)</li>
          </ul>

          <h2>Cookies & Storage</h2>
          <p>We use cookies for:</p>
          <ul>
            <li><strong>Essential:</strong> Authentication session cookies (required for the service to work)</li>
            <li><strong>Functional:</strong> Cookie consent preferences (stored in localStorage)</li>
            <li><strong>Analytics:</strong> Only loaded after you give explicit consent</li>
          </ul>
          <p>We never set marketing or advertising cookies.</p>

          <h2>Data Sharing</h2>
          <p>We do not sell your data. We share data only with:</p>
          <ul>
            <li><strong>Supabase:</strong> Database and authentication provider (stores your data)</li>
            <li><strong>Vercel:</strong> Hosting provider (serves the application)</li>
            <li><strong>Resend:</strong> Email delivery (sends notification emails)</li>
          </ul>

          <h2>Your Rights</h2>
          <p>You can at any time:</p>
          <ul>
            <li><strong>Export your data:</strong> Download all your personal data as JSON from Settings &gt; Privacy &gt; Export</li>
            <li><strong>Delete your account:</strong> Permanently remove all your data from Settings &gt; Privacy &gt; Delete Account</li>
            <li><strong>Change cookie preferences:</strong> Reset your cookie consent from Settings &gt; Privacy</li>
            <li><strong>Update your information:</strong> Edit your profile from Settings &gt; Profile</li>
          </ul>

          <h2>Data Retention</h2>
          <p>We keep your data as long as your account is active. When you delete your account, all your data is permanently removed from our systems within 30 days.</p>

          <h2>Children</h2>
          <p>NestCircle is not intended for use by anyone under the age of 13.</p>

          <h2>Contact</h2>
          <p>For privacy questions, contact us at privacy@nestcircle.com</p>
        </div>
      </div>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Terms of Service</h1>
        <div className="prose prose-gray max-w-none">
          <p className="text-sm text-gray-500">Last updated: February 16, 2026</p>

          <h2>Acceptance of Terms</h2>
          <p>By using NestCircle, you agree to these terms. If you don&apos;t agree, please don&apos;t use the service.</p>

          <h2>What NestCircle Is</h2>
          <p>NestCircle is a platform for creating and managing small private communities (&quot;circles&quot;). We provide discussion boards, event planning, and resource sharing tools.</p>

          <h2>Your Account</h2>
          <ul>
            <li>You must be at least 13 years old to use NestCircle</li>
            <li>You are responsible for your account security</li>
            <li>One account per person</li>
            <li>Provide accurate information</li>
          </ul>

          <h2>Content Guidelines</h2>
          <p>You are responsible for content you post. You must not post:</p>
          <ul>
            <li>Illegal content or content that promotes illegal activities</li>
            <li>Harassment, hate speech, or threats</li>
            <li>Spam or unsolicited advertising</li>
            <li>Content that infringes others&apos; intellectual property</li>
            <li>Malware or malicious links</li>
          </ul>

          <h2>Your Content</h2>
          <p>You own the content you create. By posting on NestCircle, you grant us a license to display and distribute that content within the platform. You can delete your content at any time.</p>

          <h2>Free Tier</h2>
          <p>NestCircle is free for circles with up to 50 members. We may introduce paid tiers for larger groups or additional features in the future.</p>

          <h2>Service Availability</h2>
          <p>We aim to keep NestCircle available at all times but cannot guarantee 100% uptime. We may modify or discontinue features with reasonable notice.</p>

          <h2>Termination</h2>
          <p>We may suspend or terminate accounts that violate these terms. You can delete your account at any time from Settings.</p>

          <h2>Limitation of Liability</h2>
          <p>NestCircle is provided &quot;as is&quot; without warranties. We are not liable for any damages arising from use of the service.</p>

          <h2>Changes to Terms</h2>
          <p>We may update these terms. Continued use after changes means you accept the new terms.</p>

          <h2>Contact</h2>
          <p>Questions about these terms? Contact us at legal@nestcircle.com</p>
        </div>
      </div>
      <Footer />
    </>
  );
}

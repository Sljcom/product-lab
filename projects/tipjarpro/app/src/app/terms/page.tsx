import Link from "next/link";
import Logo from "@/components/illustrations/Logo";

export const metadata = {
  title: "Terms of Service — TipJar Pro",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-200 px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Logo size={24} />
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-700">← Home</Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="font-display text-4xl font-bold text-slate-900 mb-2">Terms of Service</h1>
        <p className="text-slate-500 mb-10">Last updated: February 2026</p>

        <div className="prose prose-slate max-w-none">
          <h2>1. Acceptance</h2>
          <p>By using TipJar Pro, you agree to these Terms of Service. If you do not agree, do not use the service.</p>

          <h2>2. Who can use TipJar Pro</h2>
          <p>You must be at least 18 years old. By creating an account, you confirm you are 18+. If you are under 18, you may not use TipJar Pro.</p>

          <h2>3. Creator accounts</h2>
          <p>Creator accounts are for individuals or entities creating original content or services. You are responsible for all content on your page. Content must not be illegal, harmful, deceptive, or violate third-party rights.</p>

          <h2>4. Payments and fees</h2>
          <ul>
            <li><strong>Free plan:</strong> 5% platform fee on all payments processed through TipJar Pro, plus Stripe processing fees (~2.9% + 30¢).</li>
            <li><strong>Pro plan:</strong> $8/month subscription. 0% platform fee. Stripe processing fees still apply.</li>
            <li>All payments are processed by Stripe. By accepting payments, you agree to <a href="https://stripe.com/legal">Stripe&apos;s terms</a>.</li>
            <li>We reserve the right to modify fee structures with 30 days&apos; notice.</li>
          </ul>

          <h2>5. Prohibited conduct</h2>
          <p>You may not use TipJar Pro to:</p>
          <ul>
            <li>Accept payments for illegal goods or services</li>
            <li>Misrepresent your identity or affiliation</li>
            <li>Spam or harass supporters</li>
            <li>Circumvent payment processing fees</li>
            <li>Upload malware or otherwise attack the platform</li>
          </ul>

          <h2>6. Content</h2>
          <p>You own the content you create. By posting it on TipJar Pro, you grant us a license to host and display it as part of operating the service. We do not claim ownership of your content.</p>

          <h2>7. Account termination</h2>
          <p>We may suspend or terminate accounts that violate these Terms. You may delete your account at any time via Settings. Upon termination, your public page will be removed immediately.</p>

          <h2>8. Limitation of liability</h2>
          <p>TipJar Pro is provided &quot;as is&quot; without warranties. We are not liable for indirect, incidental, or consequential damages. Our maximum liability is limited to fees paid in the last 12 months.</p>

          <h2>9. Governing law</h2>
          <p>These terms are governed by the laws of Delaware, USA. Disputes shall be resolved in Delaware courts.</p>

          <h2>10. Changes to terms</h2>
          <p>We may update these Terms. We will notify you by email for material changes. Continued use of the service constitutes acceptance of updated terms.</p>

          <h2>Contact</h2>
          <p>Questions? Email <a href="mailto:legal@tipjar.pro">legal@tipjar.pro</a></p>
        </div>
      </main>

      <footer className="border-t border-slate-200 px-4 py-8 mt-12">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Logo size={20} />
          <nav className="flex gap-4" aria-label="Footer">
            <Link href="/privacy" className="text-sm text-slate-500 hover:text-slate-700">Privacy</Link>
            <Link href="/login" className="text-sm text-slate-500 hover:text-slate-700">Sign in</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Logo } from "@/components/Logo";

export function PrivacyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — PaletteSnap</title>
      </Helmet>

      <div className="min-h-screen bg-canvas">
        <nav className="border-b border-fog bg-white">
          <div className="mx-auto flex max-w-4xl items-center px-4 py-4 sm:px-6">
            <Link to="/">
              <Logo className="text-lg h-7" />
            </Link>
          </div>
        </nav>

        <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 prose-sm">
          <h1 className="font-serif text-4xl text-obsidian mb-2">Privacy Policy</h1>
          <p className="text-sm text-ash mb-10">Last updated: February 17, 2026</p>

          <div className="space-y-8 text-ash leading-relaxed">
            <section>
              <h2 className="font-medium text-obsidian text-lg mb-3">The short version</h2>
              <p>
                <strong className="text-obsidian">Your images never leave your browser.</strong> Color extraction happens entirely in JavaScript on your device. We don't see your photos or logos.
              </p>
              <p className="mt-2">
                If you create an account, we store your email and saved brand kits (hex codes + font names — not images). You can export or delete this at any time.
              </p>
            </section>

            <section>
              <h2 className="font-medium text-obsidian text-lg mb-3">What we collect</h2>
              <ul className="list-disc list-inside space-y-1.5">
                <li><strong className="text-obsidian">Images:</strong> Not collected. Processed locally in your browser only.</li>
                <li><strong className="text-obsidian">Brand kit data:</strong> If you create an account, we store your saved kits (color hex codes, font pairing names, brand name text). No images.</li>
                <li><strong className="text-obsidian">Email address:</strong> Required for accounts. Used only for authentication and account recovery.</li>
                <li><strong className="text-obsidian">Payment information:</strong> Handled entirely by Stripe. We never see or store your card details.</li>
                <li><strong className="text-obsidian">Analytics:</strong> We use Plausible Analytics (privacy-friendly, no cookies, no personal data) only if you consent. You can reject analytics via the cookie banner.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-medium text-obsidian text-lg mb-3">Cookies and storage</h2>
              <ul className="list-disc list-inside space-y-1.5">
                <li><strong className="text-obsidian">Essential:</strong> Supabase auth session (required for login to work). Always set.</li>
                <li><strong className="text-obsidian">Analytics:</strong> Plausible script (set only after you accept analytics). No tracking cookies. <Link to="/" className="text-plum-700 hover:underline">Change preferences</Link></li>
                <li><strong className="text-obsidian">localStorage:</strong> Your cookie consent choice. Current brand kit state (not images). Recent kit history (if you haven't logged in).</li>
              </ul>
            </section>

            <section>
              <h2 className="font-medium text-obsidian text-lg mb-3">Your rights</h2>
              <ul className="list-disc list-inside space-y-1.5">
                <li><strong className="text-obsidian">Access:</strong> Log in and view all your saved kits in My Dashboard.</li>
                <li><strong className="text-obsidian">Export:</strong> Settings → "Export my data" downloads all your data as JSON.</li>
                <li><strong className="text-obsidian">Delete:</strong> Settings → "Delete account" permanently removes your account and all data.</li>
                <li><strong className="text-obsidian">Consent:</strong> Reject analytics at any time via the cookie banner or by clearing your browser storage.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-medium text-obsidian text-lg mb-3">Data retention</h2>
              <p>Saved brand kits are kept until you delete them or close your account. We don't retain data after account deletion.</p>
            </section>

            <section>
              <h2 className="font-medium text-obsidian text-lg mb-3">Third-party services</h2>
              <ul className="list-disc list-inside space-y-1.5">
                <li><strong className="text-obsidian">Supabase:</strong> Authentication and database. EU region. GDPR-compliant.</li>
                <li><strong className="text-obsidian">Stripe:</strong> Payment processing. PCI-DSS compliant. See stripe.com/privacy.</li>
                <li><strong className="text-obsidian">Plausible Analytics:</strong> Privacy-first analytics. No cookies. No personal data. EU-hosted. See plausible.io/privacy.</li>
                <li><strong className="text-obsidian">Google Fonts:</strong> Font files loaded client-side. Google may log font requests. See fonts.google.com/about.</li>
                <li><strong className="text-obsidian">Vercel:</strong> Hosting. See vercel.com/legal/privacy-policy.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-medium text-obsidian text-lg mb-3">Contact</h2>
              <p>Questions about privacy?{" "}
                <a href="mailto:privacy@palettesnap.app" className="text-plum-700 hover:underline">
                  privacy@palettesnap.app
                </a>
              </p>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}

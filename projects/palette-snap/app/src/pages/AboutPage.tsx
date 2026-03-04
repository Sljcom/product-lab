import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Logo } from "@/components/Logo";

export function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About — PaletteSnap</title>
      </Helmet>

      <div className="min-h-screen bg-canvas">
        <nav className="border-b border-fog bg-white">
          <div className="mx-auto flex max-w-4xl items-center px-4 py-4 sm:px-6">
            <Link to="/">
              <Logo className="text-lg h-7" />
            </Link>
          </div>
        </nav>

        <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
          <h1 className="font-serif text-4xl text-obsidian mb-6">
            Professional branding shouldn't cost $5,000
          </h1>

          <div className="space-y-5 text-ash leading-relaxed">
            <p>
              There are 41.8 million solopreneurs in the US. Most of them need to look professional, but the tools available are either too expensive (Looka, Brandmark), too complex (Adobe Creative Suite), or too incomplete (Coolors, Adobe Color — which only give you hex codes, not a full brand system).
            </p>

            <p>
              PaletteSnap was built to solve a very specific problem:{" "}
              <strong className="text-obsidian">
                non-designers who need a cohesive brand identity in minutes, not months.
              </strong>
            </p>

            <p>
              Upload any photo — your product, your logo, a mood board. PaletteSnap extracts the dominant colors, assigns them roles (primary, secondary, accent, neutrals), suggests font pairings that complement the palette, and generates a downloadable style guide card you can share with anyone.
            </p>

            <p>
              The core tool is free and always will be. Your images never leave your browser — color extraction happens entirely in JavaScript on your device. No account required, no subscription, no catch.
            </p>

            <div className="rounded-2xl border border-fog bg-white p-6 mt-8">
              <h2 className="font-serif text-xl text-obsidian mb-3">The philosophy</h2>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-coral-500 font-bold mt-0.5">→</span>
                  <span>Zero friction first. Results before signup.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-coral-500 font-bold mt-0.5">→</span>
                  <span>Privacy by design. Your images stay on your device.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-coral-500 font-bold mt-0.5">→</span>
                  <span>Language for non-designers. No jargon, no overwhelming options.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-coral-500 font-bold mt-0.5">→</span>
                  <span>Honest pricing. Pay only for what you actually need.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-plum-800 px-6 py-3 text-sm font-medium text-white hover:bg-plum-700 transition-colors"
            >
              Try PaletteSnap free
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}

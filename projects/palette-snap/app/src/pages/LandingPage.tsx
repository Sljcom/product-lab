import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Sparkles, Download, Zap } from "lucide-react";
import { UploadZone } from "@/components/UploadZone";
import { Logo } from "@/components/Logo";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { useColorExtraction } from "@/features/color-extraction/useColorExtraction";
import { useBrandKitStore } from "@/features/brand-kit/brandKitStore";
import { useAuth } from "@/features/auth/AuthProvider";
import { Link } from "react-router-dom";

export function LandingPage() {
  const navigate = useNavigate();
  const { extractFromFile, state } = useColorExtraction();
  const { setColors, setImageUrl, setImageFile } = useBrandKitStore();
  const { user } = useAuth();

  const handleFile = useCallback(
    async (file: File) => {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
      setImageFile(file);
      await extractFromFile(file);

      if (state.status !== "error") {
        navigate("/kit");
      }
    },
    [extractFromFile, navigate, setImageUrl, setImageFile, state.status]
  );

  // Navigate after extraction regardless - ResultsPage handles loading state
  const handleFileWithNav = useCallback(
    async (file: File) => {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
      setImageFile(file);
      navigate("/kit");
      await extractFromFile(file);
    },
    [extractFromFile, navigate, setImageUrl, setImageFile]
  );

  const isLoading = state.status === "loading";

  return (
    <>
      <Helmet>
        <title>PaletteSnap — Brand colors, fonts & style guide from any photo</title>
        <meta
          name="description"
          content="Upload your logo or photo and get a complete brand kit in 30 seconds. Colors, fonts, and downloadable style guide — free, no signup required."
        />
      </Helmet>

      <div className="min-h-screen bg-canvas">
        {/* Nav */}
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <Logo className="text-xl h-8" />
          <div className="flex items-center gap-4">
            <Link
              to="/pricing"
              className="text-sm font-medium text-ash hover:text-obsidian transition-colors"
            >
              Pricing
            </Link>
            {user ? (
              <Link
                to="/dashboard"
                className="rounded-xl bg-plum-800 px-4 py-2 text-sm font-medium text-white hover:bg-plum-700 transition-colors"
              >
                My Kits
              </Link>
            ) : (
              <Link
                to="/login"
                className="rounded-xl bg-plum-800 px-4 py-2 text-sm font-medium text-white hover:bg-plum-700 transition-colors"
              >
                Sign in
              </Link>
            )}
          </div>
        </nav>

        {/* Hero */}
        <main className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Radial gradient accent */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[500px]"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(45,27,105,0.06) 0%, transparent 70%)",
            }}
          />

          <div className="py-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Eyebrow */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-plum-100 bg-plum-50 px-4 py-1.5">
                <Sparkles size={14} className="text-plum-600" />
                <span className="text-sm font-medium text-plum-700">
                  Free · No signup required
                </span>
              </div>

              {/* Headline */}
              <h1 className="mx-auto max-w-3xl font-serif text-4xl leading-tight text-obsidian sm:text-5xl lg:text-6xl">
                Your brand colors, fonts & style guide in 30 seconds
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-lg text-ash leading-relaxed">
                Upload your logo or any photo. Get a complete brand kit — color
                palette, font pairings, and a downloadable style guide card.
                Instantly. Free.
              </p>
            </motion.div>

            {/* Upload Zone */}
            <motion.div
              className="mx-auto mt-10 max-w-lg"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <UploadZone onFile={handleFileWithNav} disabled={isLoading} />

              {state.status === "error" && (
                <p className="mt-3 text-sm text-coral-500">
                  {state.error}
                </p>
              )}
            </motion.div>

            {/* Trust signals */}
            <motion.div
              className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-ash"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-1.5">
                <Zap size={14} className="text-golden-500" />
                <span>Results in under 3 seconds</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Download size={14} className="text-coral-500" />
                <span>Free PNG download</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-plum-500" />
                <span>Your image never leaves your browser</span>
              </div>
            </motion.div>
          </div>

          {/* Illustration */}
          <motion.div
            className="mx-auto max-w-2xl pb-16"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <HeroIllustration className="w-full" />
          </motion.div>

          {/* How it works */}
          <section className="border-t border-fog py-20">
            <h2 className="mb-12 text-center font-serif text-3xl text-obsidian">
              Three steps to a polished brand
            </h2>
            <div className="grid gap-8 sm:grid-cols-3">
              {[
                {
                  step: "01",
                  icon: <Download size={24} strokeWidth={1.5} />,
                  title: "Upload your image",
                  desc: "Drop your logo, product photo, or any image. No account needed.",
                },
                {
                  step: "02",
                  icon: <Sparkles size={24} strokeWidth={1.5} />,
                  title: "We extract your palette",
                  desc: "Colors are assigned roles (primary, secondary, accent, neutrals) automatically.",
                },
                {
                  step: "03",
                  icon: <Zap size={24} strokeWidth={1.5} />,
                  title: "Download your brand kit",
                  desc: "Get font pairings, hex codes, and a shareable style guide card. Free.",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="mb-4 inline-flex size-14 items-center justify-center rounded-2xl bg-plum-50 text-plum-700">
                    {item.icon}
                  </div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-widest text-ash">
                    Step {item.step}
                  </p>
                  <h3 className="mb-2 font-serif text-xl text-obsidian">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ash leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Pricing preview */}
          <section className="border-t border-fog py-20 text-center">
            <h2 className="font-serif text-3xl text-obsidian mb-4">
              Simple, honest pricing
            </h2>
            <p className="text-ash mb-10 max-w-md mx-auto">
              The core tool is free forever. Pay only when you need extras.
            </p>
            <div className="grid gap-4 sm:grid-cols-3 max-w-3xl mx-auto">
              {[
                {
                  name: "Free",
                  price: "$0",
                  features: ["Color palette extraction", "Font pairing suggestions", "PNG brand card download", "Shareable link"],
                  cta: "Get started",
                  href: "/",
                  primary: false,
                },
                {
                  name: "One-time Kit",
                  price: "$4.99",
                  features: ["Everything in Free", "CSS variables snippet", "PDF brand card", "Font download pack"],
                  cta: "Buy once",
                  href: "/pricing",
                  primary: true,
                },
                {
                  name: "Pro",
                  price: "$3.99/mo",
                  features: ["Everything in One-time", "Save unlimited kits", "Multiple card designs", "Client kit management"],
                  cta: "Start Pro",
                  href: "/pricing",
                  primary: false,
                },
              ].map((tier) => (
                <div
                  key={tier.name}
                  className={`rounded-2xl border p-6 text-left ${
                    tier.primary
                      ? "border-plum-800 bg-plum-800 text-white"
                      : "border-fog bg-white"
                  }`}
                >
                  <p className={`text-sm font-bold uppercase tracking-wider mb-1 ${tier.primary ? "text-plum-200" : "text-ash"}`}>
                    {tier.name}
                  </p>
                  <p className={`text-3xl font-serif mb-4 ${tier.primary ? "text-white" : "text-obsidian"}`}>
                    {tier.price}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {tier.features.map((f) => (
                      <li key={f} className={`text-sm flex items-start gap-2 ${tier.primary ? "text-plum-100" : "text-ash"}`}>
                        <span className={`mt-0.5 text-xs ${tier.primary ? "text-golden-400" : "text-coral-500"}`}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={tier.href}
                    className={`block w-full rounded-xl py-2.5 text-center text-sm font-medium transition-colors ${
                      tier.primary
                        ? "bg-coral-500 text-white hover:bg-coral-400"
                        : "border border-fog bg-canvas text-obsidian hover:border-plum-200 hover:bg-plum-50"
                    }`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-fog py-12">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 sm:flex-row sm:justify-between">
            <Logo className="text-base h-6" />
            <div className="flex gap-6 text-sm text-ash">
              <Link to="/about" className="hover:text-obsidian transition-colors">About</Link>
              <Link to="/pricing" className="hover:text-obsidian transition-colors">Pricing</Link>
              <Link to="/privacy" className="hover:text-obsidian transition-colors">Privacy</Link>
            </div>
            <p className="text-xs text-fog">
              © 2026 PaletteSnap
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}

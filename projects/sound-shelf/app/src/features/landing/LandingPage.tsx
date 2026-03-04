import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CloudRain, Flame, Coffee, Compass, Bookmark, Share2, Zap } from "lucide-react";
import { Helmet } from "react-helmet-async";
import HeroMixer from "@/components/illustrations/HeroMixer";

const FEATURES = [
  {
    icon: CloudRain,
    color: "text-blue-400",
    bg: "bg-blue-950/30 border-blue-800/40",
    title: "Layer sounds freely",
    desc: "Mix rain, café noise, fire, and more. Up to 4 layers free, 6 with Pro.",
  },
  {
    icon: Bookmark,
    color: "text-amber-400",
    bg: "bg-amber-950/30 border-amber-800/40",
    title: "Save named shelves",
    desc: "Name your perfect mix and return to it instantly — no re-mixing every day.",
  },
  {
    icon: Compass,
    color: "text-violet-400",
    bg: "bg-violet-950/30 border-violet-800/40",
    title: "Discover community mixes",
    desc: "Browse shelves shared by other deep workers and focus enthusiasts.",
  },
  {
    icon: Share2,
    color: "text-green-400",
    bg: "bg-green-950/30 border-green-800/40",
    title: "Share your soundscape",
    desc: "Share a link to your shelf — teammates can load it in one click.",
  },
];

const SOUNDS_PREVIEW = [
  { label: "Rain", color: "bg-blue-500/20 text-blue-400 border-blue-700/40" },
  { label: "Coffee Shop", color: "bg-amber-500/20 text-amber-400 border-amber-700/40" },
  { label: "Fireplace", color: "bg-orange-500/20 text-orange-400 border-orange-700/40" },
  { label: "Forest", color: "bg-green-500/20 text-green-400 border-green-700/40" },
  { label: "Lo-fi Piano", color: "bg-yellow-500/20 text-yellow-400 border-yellow-700/40" },
  { label: "Brown Noise", color: "bg-slate-500/20 text-slate-400 border-slate-700/40" },
  { label: "Ocean", color: "bg-cyan-500/20 text-cyan-400 border-cyan-700/40" },
  { label: "+ more", color: "bg-slate-800/60 text-slate-500 border-slate-700/40" },
];

function LandingPage() {
  return (
    <>
      <Helmet>
        <title>SoundShelf — Mix your perfect focus environment</title>
        <meta
          name="description"
          content="Layer rain, café noise, lo-fi piano, and more. Save named soundscapes and share them with your team. No ads, no distractions."
        />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-20 sm:py-28">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-96 w-96 rounded-full bg-amber-500/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
            {/* Copy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-1 text-center lg:text-left"
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-800/40 bg-amber-950/30 px-3 py-1 text-xs font-medium text-amber-400">
                <Zap className="size-3" />
                Free to mix · No ads · No distractions
              </div>

              <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                Mix your perfect{" "}
                <span className="text-amber-400">focus environment</span>
              </h1>

              <p className="mt-6 max-w-lg text-lg text-slate-400">
                Layer ambient sounds, save your favorite mixes as shelves, and
                discover what other deep workers are listening to.
              </p>

              {/* Sound chips preview */}
              <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                {SOUNDS_PREVIEW.map(({ label, color }) => (
                  <span
                    key={label}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${color}`}
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Link
                  to="/mixer"
                  className="rounded-xl bg-amber-500 px-8 py-3 text-base font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
                >
                  Open the mixer
                </Link>
                <Link
                  to="/explore"
                  className="rounded-xl border border-slate-700 px-8 py-3 text-base font-medium text-slate-300 hover:border-slate-600 hover:text-white transition-colors"
                >
                  Browse community
                </Link>
              </div>

              <p className="mt-4 text-sm text-slate-600">
                No account needed to start mixing.
              </p>
            </motion.div>

            {/* Hero illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex-1 w-full max-w-md lg:max-w-none"
            >
              <HeroMixer className="w-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20 border-t border-slate-800/60">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-12 text-center"
          >
            <h2 className="font-display text-3xl font-bold text-white">
              Everything you need to focus
            </h2>
            <p className="mt-3 text-slate-400">
              No ads, no subscriptions required to start. Just clean, layered sound.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, color, bg, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className={`flex gap-4 rounded-xl border p-5 ${bg}`}
              >
                <div className="flex-shrink-0">
                  <Icon className={`size-5 ${color}`} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="px-4 py-20 border-t border-slate-800/60">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="font-display text-3xl font-bold text-white">
              Start free, upgrade when you&apos;re ready
            </h2>
            <p className="mt-4 text-slate-400">
              The mixer is always free. Pro unlocks more layers, unlimited shelves, and premium sounds.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Free */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-left">
                <p className="font-display text-lg font-semibold text-white">Free</p>
                <p className="mt-1 font-mono text-3xl font-bold text-white">$0</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                  {["12 ambient sounds", "Up to 4 layers at once", "1 saved shelf", "Community browsing"].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="size-4 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-[10px]">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/mixer"
                  className="mt-6 block w-full rounded-lg border border-slate-700 py-2 text-center text-sm font-medium text-slate-300 hover:border-slate-600 transition-colors"
                >
                  Start mixing
                </Link>
              </div>

              {/* Pro */}
              <div className="rounded-2xl border border-amber-500/40 bg-amber-950/10 p-6 text-left relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-semibold text-slate-950">
                    PRO
                  </span>
                </div>
                <p className="font-display text-lg font-semibold text-white">Pro</p>
                <p className="mt-1 font-mono text-3xl font-bold text-white">
                  $3.99<span className="text-lg font-normal text-slate-500">/mo</span>
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                  {["16 sounds including exclusives", "Up to 6 layers at once", "Unlimited saved shelves", "Private shelves", "PWA offline mode", "Focus timer (Pomodoro)"].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="size-4 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px]">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/upgrade"
                  className="mt-6 block w-full rounded-lg bg-amber-500 py-2 text-center text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
                >
                  Upgrade to Pro
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 border-t border-slate-800/60">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 mb-6">
            <Coffee className="size-8 text-amber-400" />
          </div>
          <h2 className="font-display text-3xl font-bold text-white">
            Your perfect session starts here
          </h2>
          <p className="mt-4 text-slate-400">
            Open the mixer, layer your sounds, and get into the zone in under 60 seconds.
          </p>
          <div className="mt-8">
            <Link
              to="/mixer"
              className="inline-block rounded-xl bg-amber-500 px-10 py-3 text-base font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
            >
              Open the mixer — it&apos;s free
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/60 px-4 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 text-sm text-slate-600 sm:flex-row sm:justify-between">
          <p>© 2026 SoundShelf. Made for deep workers.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-slate-400 transition-colors">Privacy</Link>
            <Link to="/explore" className="hover:text-slate-400 transition-colors">Explore</Link>
            <Link to="/upgrade" className="hover:text-slate-400 transition-colors">Upgrade</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default LandingPage;

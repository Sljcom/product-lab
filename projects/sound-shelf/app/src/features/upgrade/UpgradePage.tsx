import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, Check, Headphones, Lock, Layers, Infinity } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useAuthStore } from "@/stores/useAuthStore";

const PRO_FEATURES = [
  { icon: Layers, text: "6 simultaneous sound layers (vs. 4 on Free)" },
  { icon: Infinity, text: "Unlimited saved shelves (vs. 1 on Free)" },
  { icon: Headphones, text: "4 exclusive Pro sounds (binaural beats, night crickets, library, lo-fi beats)" },
  { icon: Lock, text: "Private shelves — save without sharing" },
  { icon: Zap, text: "PWA offline mode — audio cached for offline sessions" },
  { icon: Zap, text: "Pomodoro focus timer overlay (25/50 min)" },
];

function UpgradePage() {
  const { user } = useAuthStore();

  async function handleCheckout(interval: "monthly" | "yearly") {
    if (!user) {
      window.location.href = `/signup?redirect=/upgrade&plan=${interval}`;
      return;
    }
    // In demo mode, show a message
    alert("Stripe integration requires your own API keys. See the README for setup instructions.");
  }

  return (
    <>
      <Helmet>
        <title>Upgrade to Pro — SoundShelf</title>
        <meta name="description" content="Unlock 6-layer mixing, unlimited shelves, exclusive sounds, and PWA offline mode." />
      </Helmet>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto max-w-3xl px-4 py-16"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center size-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 mb-6">
            <Zap className="size-7 text-amber-400" />
          </div>
          <h1 className="font-display text-4xl font-bold text-white">
            Upgrade to <span className="text-amber-400">Pro</span>
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            More layers, more sounds, more focus.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mb-12">
          {/* Monthly */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm font-medium text-slate-400 mb-1">Monthly</p>
            <p className="font-mono text-4xl font-bold text-white">
              $3.99<span className="text-lg font-normal text-slate-500">/mo</span>
            </p>
            <p className="text-sm text-slate-600 mt-1">Billed monthly. Cancel anytime.</p>
            <button
              onClick={() => handleCheckout("monthly")}
              className="mt-6 w-full rounded-lg border border-amber-500/40 bg-amber-500/10 py-2.5 text-sm font-semibold text-amber-400 hover:bg-amber-500/20 transition-colors"
            >
              Subscribe monthly
            </button>
          </div>

          {/* Yearly — best value */}
          <div className="rounded-2xl border border-amber-500/40 bg-amber-950/10 p-6 relative">
            <div className="absolute top-4 right-4">
              <span className="rounded-full bg-amber-500 px-2.5 py-1 text-xs font-bold text-slate-950">
                SAVE 39%
              </span>
            </div>
            <p className="text-sm font-medium text-slate-400 mb-1">Yearly</p>
            <p className="font-mono text-4xl font-bold text-white">
              $29<span className="text-lg font-normal text-slate-500">/yr</span>
            </p>
            <p className="text-sm text-slate-500 mt-1">$2.42/mo — best value.</p>
            <button
              onClick={() => handleCheckout("yearly")}
              className="mt-6 w-full rounded-lg bg-amber-500 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
            >
              Subscribe yearly
            </button>
          </div>
        </div>

        {/* Pro features */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 mb-8">
          <h2 className="font-display text-lg font-semibold text-white mb-4">
            Everything in Pro
          </h2>
          <ul className="space-y-3">
            {PRO_FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-0.5 flex size-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-500/20">
                  <Check className="size-3 text-amber-400" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center text-sm text-slate-600">
          Already have Pro?{" "}
          {user ? (
            <Link to="/dashboard" className="text-amber-400 hover:text-amber-300">
              Go to dashboard
            </Link>
          ) : (
            <Link to="/login" className="text-amber-400 hover:text-amber-300">
              Log in
            </Link>
          )}{" "}
          · Payments are handled securely by Stripe. We never store card details.
        </p>
      </motion.div>
    </>
  );
}

export default UpgradePage;

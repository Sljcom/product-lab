import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layers, Users, ArrowLeftRight, Star, Shield, Crown } from "lucide-react";
import { HeroShelf } from "@/components/illustrations/HeroShelf";

const FEATURES = [
  {
    icon: Layers,
    title: "Track Everything",
    desc: "Cards, vinyl, toys, comics, sneakers — all in one beautiful place.",
  },
  {
    icon: Users,
    title: "Show It Off",
    desc: "Public profile with your collection. Share with the community.",
  },
  {
    icon: ArrowLeftRight,
    title: "Trade & Connect",
    desc: "Mark items for trade. Find collectors who have what you want.",
  },
  {
    icon: Star,
    title: "Smart Wishlists",
    desc: "Track what you're looking for. Get matched when it appears.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    desc: "Your data is yours. Export, delete, or keep your collection private.",
  },
  {
    icon: Crown,
    title: "Pro Analytics",
    desc: "Value tracking, charts, and collection insights for serious collectors.",
  },
];

const SOCIAL_PROOF = [
  { stat: "50M+", label: "Collectors in the US alone" },
  { stat: "$464B", label: "Global collectibles market" },
  { stat: "5", label: "Categories at launch" },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="mx-auto max-w-5xl text-center">
          <motion.h1
            className="font-heading text-4xl font-bold text-ivory sm:text-5xl md:text-6xl leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Your entire collection.
            <br />
            <span className="text-amber">One beautiful place.</span>
          </motion.h1>
          <motion.p
            className="mx-auto mt-6 max-w-2xl text-lg text-ash"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Track, discover, and trade across cards, vinyl, toys, comics, sneakers, and more.
            The social home for collectors of everything physical.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/signup"
              className="rounded-button bg-amber px-8 py-3.5 text-base font-heading font-semibold text-bg hover:bg-amber-light transition-colors shadow-lg shadow-amber/20"
            >
              Start Free
            </Link>
            <Link
              to="/explore"
              className="rounded-button border border-border px-8 py-3.5 text-base font-heading font-medium text-ash hover:text-ivory hover:border-ash/40 transition-colors"
            >
              Browse Collections
            </Link>
          </motion.div>
        </div>

        {/* Hero illustration */}
        <motion.div
          className="mx-auto mt-16 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <HeroShelf className="w-full" />
        </motion.div>

        {/* Ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber/5 blur-3xl pointer-events-none" />
      </section>

      {/* Social proof */}
      <section className="border-y border-border py-12 px-4">
        <div className="mx-auto max-w-4xl grid grid-cols-3 gap-8 text-center">
          {SOCIAL_PROOF.map((item) => (
            <div key={item.label}>
              <div className="font-heading text-2xl font-bold text-amber sm:text-3xl">{item.stat}</div>
              <div className="mt-1 text-xs text-ash sm:text-sm">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-heading text-3xl font-bold text-ivory">
            Built for <span className="text-amber">real collectors</span>
          </h2>
          <p className="mt-3 text-center text-ash">
            Not just a spreadsheet. Not just one category. Everything you need.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="rounded-card border border-border bg-surface p-6 transition-all duration-300 hover:border-amber/30 hover:shadow-lg hover:shadow-amber/5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <feature.icon className="h-8 w-8 text-amber mb-4" strokeWidth={1.5} />
                <h3 className="font-heading text-lg font-semibold text-ivory">{feature.title}</h3>
                <p className="mt-2 text-sm text-ash leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-2xl rounded-card border border-amber/20 bg-gradient-to-br from-amber/5 to-transparent p-10 text-center">
          <h2 className="font-heading text-2xl font-bold text-ivory">
            Ready to organize your collection?
          </h2>
          <p className="mt-3 text-ash">
            Free to start. Track up to 200 items. No credit card required.
          </p>
          <Link
            to="/signup"
            className="mt-6 inline-flex rounded-button bg-amber px-8 py-3.5 text-base font-heading font-semibold text-bg hover:bg-amber-light transition-colors shadow-lg shadow-amber/20"
          >
            Create Your Collection
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-graphite">CollectKit {new Date().getFullYear()}</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-xs text-graphite hover:text-ash transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

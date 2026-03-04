import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Users, Trophy, Download, ArrowRight, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import HeroSequencer from "./HeroSequencer";

function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-bright leading-tight">
              Make beats with friends
              <br />
              <span className="text-violet">— no skills needed</span>
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-text-muted max-w-2xl mx-auto">
              Tap a grid, drop a beat, jam with friends in real-time.
              No downloads. No accounts required. Just music.
            </p>
          </motion.div>

          <motion.div
            className="mt-8 flex items-center justify-center gap-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <Link to="/make">
              <Button size="lg">
                <Play className="size-5" />
                Start Making Beats
              </Button>
            </Link>
            <Link to="/explore">
              <Button variant="secondary" size="lg">
                Explore Beats
              </Button>
            </Link>
          </motion.div>

          {/* Interactive mini sequencer */}
          <motion.div
            className="mt-12"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <HeroSequencer />
          </motion.div>
        </div>

        {/* Background gradient orbs */}
        <div className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-violet/10 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-20 right-1/4 h-60 w-60 rounded-full bg-pink/8 blur-[100px]" />
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20 border-t border-border">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-bright text-center mb-12">
            Three steps to your first beat
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Tap",
                desc: "Tap cells on the grid to add kicks, snares, hi-hats, and melodies.",
                color: "text-violet bg-violet/10",
              },
              {
                icon: Users,
                title: "Jam",
                desc: "Invite friends to a room. Each player controls one track in real-time.",
                color: "text-pink bg-pink/10",
              },
              {
                icon: Download,
                title: "Share",
                desc: "Export as MP3 or video clip. Share directly to TikTok, Instagram, or X.",
                color: "text-cyan bg-cyan/10",
              },
            ].map((step) => (
              <motion.div
                key={step.title}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <div
                  className={`p-4 rounded-[var(--radius-lg)] mb-4 ${step.color}`}
                >
                  <step.icon className="size-8" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-text-bright">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted max-w-[260px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20 border-t border-border bg-bg-surface/30">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-bright text-center mb-12">
            Everything you need to make beats
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: Play,
                title: "Instant Beat Creation",
                desc: "4-track step sequencer with 5 sound kits. No learning curve — just tap and play.",
              },
              {
                icon: Users,
                title: "Multiplayer Jam Rooms",
                desc: "Create or join rooms for real-time collaboration. Up to 4 players, each controlling a track.",
              },
              {
                icon: Trophy,
                title: "Daily Challenges",
                desc: "Creative constraints that push your skills. Compete on leaderboards and build streaks.",
              },
              {
                icon: Download,
                title: "TikTok-Ready Export",
                desc: "One-tap MP3 and video export with animated grid visualizations. Share anywhere.",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="flex items-start gap-4 p-5 bg-bg-surface rounded-[var(--radius-lg)] border border-border"
              >
                <div className="p-2 rounded-[var(--radius-md)] bg-violet/10 text-violet shrink-0">
                  <feat.icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-heading text-sm font-semibold text-text-bright">
                    {feat.title}
                  </h3>
                  <p className="mt-1 text-xs text-text-muted">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-bright">
            Ready to drop your first beat?
          </h2>
          <p className="mt-3 text-text-muted">
            No account needed. No downloads. Just click and create.
          </p>
          <Link to="/make" className="inline-block mt-6">
            <Button size="lg">
              Start Now
              <ArrowRight className="size-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;

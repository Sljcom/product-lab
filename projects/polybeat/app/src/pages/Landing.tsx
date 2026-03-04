import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, CalendarDays, Hash, Music, Share2, Trophy } from "lucide-react";
import { Logo } from "@/components/icons/Logo.tsx";
import { ROUTES } from "@/lib/constants.ts";
import { getDailyNumber, getDailySeed } from "@/lib/seedrandom.ts";

export function Landing() {
  const navigate = useNavigate();
  const dailyNumber = getDailyNumber();

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <HeroDecoration />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Logo className="mx-auto mb-6 h-12 justify-center" />
            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Tap the Beat.{" "}
              <span className="bg-gradient-to-r from-cyan-beat to-magenta-pulse bg-clip-text text-transparent">
                Share the Score.
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-text-secondary">
              A free browser rhythm game with daily challenges.
              No download. No account. Just rhythm.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <button
              onClick={() => navigate(ROUTES.play)}
              className="group flex items-center gap-2 rounded-xl bg-cyan-beat px-8 py-3.5 font-heading text-lg font-bold text-void transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-beat/25 active:scale-95"
            >
              <Zap className="size-5 transition-transform group-hover:rotate-12" />
              Play Now
            </button>
            <button
              onClick={() => navigate(ROUTES.playWithSeed(getDailySeed()))}
              className="flex items-center gap-2 rounded-xl border border-border bg-surface px-8 py-3.5 font-heading text-lg font-bold text-text-primary transition-all hover:border-cyan-beat/50 hover:bg-surface-light active:scale-95"
            >
              <CalendarDays className="size-5 text-magenta-pulse" />
              Daily #{dailyNumber}
            </button>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-surface py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-center font-heading text-2xl font-bold">How It Works</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                icon: Music,
                title: "Tap to the Beat",
                description: "Notes fall down the lanes. Hit them in time with the rhythm. Procedurally generated beats mean infinite levels.",
                color: "text-cyan-beat",
              },
              {
                icon: Share2,
                title: "Share Your Score",
                description: "Every play generates a shareable score card. Challenge your friends to beat your accuracy on the same level.",
                color: "text-magenta-pulse",
              },
              {
                icon: Trophy,
                title: "Climb the Board",
                description: "Compete on daily challenge leaderboards. Same level for everyone, every day. How high can you rank?",
                color: "text-solar-flare",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex size-14 items-center justify-center rounded-xl bg-surface-light">
                  <item.icon className={`size-7 ${item.color}`} />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seed code section */}
      <section className="border-t border-border py-16">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <Hash className="mx-auto size-8 text-violet-wave" />
          <h2 className="mt-4 font-heading text-2xl font-bold">Every Level Has a Code</h2>
          <p className="mx-auto mt-3 max-w-lg text-text-secondary">
            Share seed codes to challenge friends to the exact same level.
            Enter any number to generate a unique rhythm pattern.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-surface px-4 py-2 font-mono text-lg text-cyan-beat ring-1 ring-border">
            polybeat.app/play/<span className="text-magenta-pulse">4829371</span>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Background SVG decoration for the hero section */
function HeroDecoration() {
  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-10"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Geometric pattern */}
      <defs>
        <linearGradient id="heroGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ff00e5" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {/* Hexagons */}
      <polygon points="400,50 450,80 450,130 400,160 350,130 350,80" stroke="#00f5ff" strokeWidth="1" fill="none" opacity="0.3">
        <animateTransform attributeName="transform" type="rotate" from="0 400 105" to="360 400 105" dur="30s" repeatCount="indefinite" />
      </polygon>
      <polygon points="200,200 260,240 260,310 200,350 140,310 140,240" stroke="#ff00e5" strokeWidth="1" fill="none" opacity="0.2">
        <animateTransform attributeName="transform" type="rotate" from="360 200 275" to="0 200 275" dur="40s" repeatCount="indefinite" />
      </polygon>
      <polygon points="600,300 650,330 650,380 600,410 550,380 550,330" stroke="#8b5cf6" strokeWidth="1" fill="none" opacity="0.25">
        <animateTransform attributeName="transform" type="rotate" from="0 600 355" to="360 600 355" dur="35s" repeatCount="indefinite" />
      </polygon>
      {/* Lines */}
      <line x1="100" y1="400" x2="700" y2="200" stroke="url(#heroGrad1)" strokeWidth="0.5" />
      <line x1="50" y1="300" x2="750" y2="350" stroke="url(#heroGrad1)" strokeWidth="0.5" />
    </svg>
  );
}

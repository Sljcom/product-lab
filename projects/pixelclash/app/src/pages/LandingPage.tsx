import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Swords, Timer, Trophy, Users } from "lucide-react";
import { Logo } from "@/components/icons/Logo";
import { Button } from "@/components/ui/Button";
import { PageTransition } from "@/components/layout/PageTransition";

export function LandingPage() {
  return (
    <PageTransition>
      <div className="flex flex-col">
        {/* Hero */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 text-center overflow-hidden">
          {/* Background grid decoration */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(#2A2A3A 1px, transparent 1px), linear-gradient(90deg, #2A2A3A 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col items-center gap-6 max-w-3xl mx-auto"
          >
            <Logo variant="icon" size={80} />

            <div>
              <h1 className="font-pixel text-3xl sm:text-5xl leading-relaxed">
                <span style={{ color: "#00E5FF" }}>PIXEL</span>
                <span style={{ color: "#FF2D7B" }}>CLASH</span>
              </h1>
              <p className="text-ash font-sans text-base sm:text-lg mt-3 max-w-lg">
                60-second pixel art duels. Two players, one prompt, tiny canvas.{" "}
                <span className="text-white">The crowd votes. Glory awaits.</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/play">
                <Button variant="primary" size="lg">
                  <Swords size={18} />
                  Play Now — It&apos;s Free
                </Button>
              </Link>
              <Link to="/gallery">
                <Button variant="secondary" size="lg">
                  Browse Gallery
                </Button>
              </Link>
            </div>

            <p className="text-fog text-xs font-sans">
              No account needed to start. Play 3 matches as a guest.
            </p>
          </motion.div>
        </section>

        {/* How it works */}
        <section className="bg-charcoal border-t border-dim py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-pixel text-xl text-center text-white mb-12">
              HOW IT WORKS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                {
                  icon: Swords,
                  title: "GET MATCHED",
                  desc: "Instantly matched with another player. If no one is found, you face a worthy AI challenger.",
                  color: "#00E5FF",
                },
                {
                  icon: Timer,
                  title: "DRAW FAST",
                  desc: "60 seconds. One prompt. 16x16 canvas. Pencil, fill, eraser — go!",
                  color: "#FF2D7B",
                },
                {
                  icon: Trophy,
                  title: "WIN GLORY",
                  desc: "Spectators vote on the best art. Win matches, climb ranks, unlock cosmetics.",
                  color: "#39FF14",
                },
              ].map(({ icon: Icon, title, desc, color }, i) => (
                <motion.div
                  key={title}
                  className="flex flex-col items-center text-center gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${color}18`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={28} style={{ color }} />
                  </div>
                  <p className="font-pixel text-sm" style={{ color }}>
                    {title}
                  </p>
                  <p className="text-ash font-sans text-sm leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Community CTA */}
        <section className="py-20 px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <Users className="w-12 h-12 text-cyan mx-auto mb-4" />
            <h2 className="font-pixel text-lg text-white mb-4">
              JOIN THE BATTLE
            </h2>
            <p className="text-ash font-sans mb-6">
              Create an account to track your rank, save your art, and unlock exclusive cosmetics.
            </p>
            <Link to="/signup">
              <Button variant="primary" size="lg">
                Create Free Account
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

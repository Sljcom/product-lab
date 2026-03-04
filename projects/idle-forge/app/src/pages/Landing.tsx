import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Pickaxe, Flame, Hammer, Trophy, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Logo } from "@/components/Logo";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Landing() {
  return (
    <div className="min-h-screen bg-shadow">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-ember/10 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-forge-red/8 blur-3xl" />
        </div>

        <motion.div
          className="relative mx-auto max-w-4xl px-4 pb-16 pt-20 text-center"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="mb-6 flex justify-center">
            <Logo className="h-14" />
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-heading text-4xl font-bold leading-tight text-parchment sm:text-5xl lg:text-6xl"
          >
            Build Your Forge.
            <br />
            <span className="text-ember">Craft Your Legacy.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl text-lg text-smoke"
          >
            Mine ores, smelt metals, and craft legendary weapons in this
            browser-based idle game. No install, no pay-to-win.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex justify-center gap-4">
            <Link to="/play">
              <Button size="lg" className="gap-2">
                <Flame className="size-5" />
                Start Forging
              </Button>
            </Link>
            <Button variant="secondary" size="lg" className="gap-2" disabled>
              <Calendar className="size-5" />
              Daily Challenge
            </Button>
          </motion.div>

          {/* Hero illustration */}
          <motion.div variants={fadeUp} className="mt-12 flex justify-center">
            <HeroForgeIllustration />
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="border-t border-ash/30 bg-anvil/50 py-20">
        <div className="mx-auto max-w-5xl px-4">
          <motion.h2
            className="mb-12 text-center font-heading text-3xl font-bold text-parchment"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>

          <motion.div
            className="grid gap-6 sm:grid-cols-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeUp}>
              <Card hover className="text-center">
                <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-ember/10">
                  <Pickaxe className="size-6 text-ember" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-parchment">1. Mine</h3>
                <p className="mt-2 text-sm text-smoke">
                  Click to mine ores from the mountain. Iron, copper, gold — and eventually mithril.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeUp}>
              <Card hover className="text-center">
                <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-forge-red/10">
                  <Flame className="size-6 text-forge-red" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-parchment">2. Smelt</h3>
                <p className="mt-2 text-sm text-smoke">
                  Feed ores to the furnace. Smelt them into ingots — the building blocks of every weapon.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={fadeUp}>
              <Card hover className="text-center">
                <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-molten/10">
                  <Hammer className="size-6 text-molten" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-parchment">3. Craft</h3>
                <p className="mt-2 text-sm text-smoke">
                  Forge ingots into blades, guards, and hilts — then combine them into legendary weapons.
                </p>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features highlight */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4">
          <motion.div
            className="grid gap-8 sm:grid-cols-2"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeUp} className="flex gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-molten/10">
                <Trophy className="size-5 text-molten" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-parchment">Daily Challenges</h3>
                <p className="mt-1 text-sm text-smoke">
                  Compete daily with a unique crafting scenario. Share your score card — just like Wordle.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="flex gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amethyst/10">
                <Star className="size-5 text-amethyst" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-parchment">Prestige & Mastery</h3>
                <p className="mt-1 text-sm text-smoke">
                  Reforge your operation for permanent upgrades. Unlock new ores, recipes, and powerful bonuses.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function HeroForgeIllustration() {
  return (
    <svg viewBox="0 0 320 180" className="w-full max-w-md" fill="none">
      {/* Ground */}
      <rect x="0" y="150" width="320" height="30" fill="#1E1E2E" rx="4" />

      {/* Anvil */}
      <path d="M130 120 L190 120 L200 135 L185 145 L135 145 L120 135 Z" fill="#3D3D56" />
      <path d="M135 120 L185 120 L180 112 L140 112 Z" fill="#4D4D6A" />
      <rect x="148" y="145" width="24" height="8" rx="2" fill="#2D2D42" />

      {/* Furnace */}
      <rect x="50" y="95" width="45" height="55" rx="4" fill="#2D2D42" />
      <rect x="60" y="120" width="25" height="18" rx="2" fill="#C4301C" opacity="0.8" />

      {/* Furnace glow */}
      <circle cx="72" cy="130" r="20" fill="#E8742A" opacity="0.15" />
      <circle cx="72" cy="130" r="12" fill="#C4301C" opacity="0.2" />

      {/* Mine entrance */}
      <path d="M240 150 L250 100 L280 95 L290 150 Z" fill="#1E1E2E" />
      <path d="M243 148 L252 105 L278 100 L287 148 Z" fill="#12121E" />
      <ellipse cx="260" cy="115" rx="4" ry="3" fill="#8B8FA3" opacity="0.5" />
      <ellipse cx="270" cy="125" rx="3" ry="2" fill="#E8742A" opacity="0.4" />
      <ellipse cx="255" cy="130" rx="3" ry="2" fill="#F5B041" opacity="0.4" />

      {/* Embers */}
      <circle cx="72" cy="115" r="2" fill="#E8742A" opacity="0.8">
        <animate attributeName="cy" values="115;95;115" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0;0.8" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="68" cy="108" r="1.5" fill="#F5B041" opacity="0.6">
        <animate attributeName="cy" values="108;88;108" dur="2.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0;0.6" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="76" cy="112" r="1" fill="#E8742A" opacity="0.7">
        <animate attributeName="cy" values="112;90;112" dur="2.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;0;0.7" dur="2.8s" repeatCount="indefinite" />
      </circle>

      {/* Sparks above anvil */}
      <circle cx="158" cy="105" r="1.5" fill="#F5B041" opacity="0.8">
        <animate attributeName="cy" values="105;92;105" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0;0.8" dur="1.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="165" cy="100" r="1" fill="#E8742A" opacity="0.6">
        <animate attributeName="cy" values="100;85;100" dur="1.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0;0.6" dur="1.8s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

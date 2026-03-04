import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Zap, Users, Clock, Share2, Trophy, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import DailyChallengeBadge from "@/components/illustrations/DailyChallengeBadge";

const features = [
  {
    icon: Users,
    title: "Real-time Races",
    description: "Race against others with live progress bars. See who types fastest.",
    color: "text-brand-accent",
  },
  {
    icon: Clock,
    title: "Daily Challenge",
    description: "One text per day. Compete on the global leaderboard.",
    color: "text-brand-warning",
  },
  {
    icon: Share2,
    title: "Speed Cards",
    description: "Share your WPM results with beautiful speed cards.",
    color: "text-brand-success",
  },
];

const stats = [
  { label: "Text passages", value: "20+" },
  { label: "Categories", value: "3" },
  { label: "Max players", value: "8" },
];

function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:pt-24">
        {/* Ambient glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-accent/5 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-heading text-4xl font-bold leading-tight text-brand-text sm:text-5xl lg:text-6xl">
              Race the World.{" "}
              <span className="bg-gradient-to-r from-brand-accent to-brand-success bg-clip-text text-transparent">
                One Word at a Time.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-brand-text-secondary sm:text-xl">
              A beautiful typing speed game for people who actually care about their WPM.
              Race others in real-time, tackle daily challenges, and share your speed.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Link to="/race">
              <Button size="lg" className="text-base">
                <Zap className="size-5" />
                Play Now — No Account Needed
              </Button>
            </Link>
            <Link to="/daily">
              <Button variant="secondary" size="lg" className="text-base">
                <Clock className="size-5" />
                Daily Challenge
              </Button>
            </Link>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex justify-center gap-8"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-2xl font-bold text-brand-text">
                  {stat.value}
                </div>
                <div className="text-xs text-brand-text-muted">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-brand-border bg-brand-surface/50 px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center font-heading text-2xl font-bold text-brand-text sm:text-3xl">
            Everything you need to type faster
          </h2>

          <div className="grid gap-6 sm:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="rounded-xl border border-brand-border bg-brand-surface p-6 text-center transition-all hover:border-brand-text-muted"
              >
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-brand-elevated">
                  <feature.icon className={`size-6 ${feature.color}`} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-brand-text">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-brand-text-secondary">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center font-heading text-2xl font-bold text-brand-text sm:text-3xl">
            How It Works
          </h2>

          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Pick your race",
                description: "Choose a text category and difficulty, or jump into the daily challenge.",
                icon: Zap,
              },
              {
                step: "2",
                title: "Type and race",
                description: "Type the passage as fast and accurately as you can. Watch others race live.",
                icon: Trophy,
              },
              {
                step: "3",
                title: "Share your speed",
                description: "Get your WPM results and share your speed card with friends.",
                icon: Share2,
              },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="mx-auto mb-4 flex size-10 items-center justify-center rounded-full bg-brand-accent-muted font-heading text-lg font-bold text-brand-accent">
                  {item.step}
                </div>
                <h3 className="font-heading text-lg font-semibold text-brand-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-brand-text-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily challenge CTA */}
      <section className="border-t border-brand-border bg-brand-surface/50 px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <DailyChallengeBadge className="mx-auto mb-4 size-16" />
          <h2 className="font-heading text-2xl font-bold text-brand-text">
            Today's Daily Challenge
          </h2>
          <p className="mt-2 text-brand-text-secondary">
            One text, one day, one global leaderboard. How fast can you type it?
          </p>
          <Link to="/daily" className="mt-6 inline-block">
            <Button variant="primary" size="lg">
              Take the Challenge
              <ChevronRight className="size-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-text">
            Ready to race?
          </h2>
          <p className="mt-3 text-lg text-brand-text-secondary">
            No account required. Just pick a name and go.
          </p>
          <Link to="/race" className="mt-6 inline-block">
            <Button size="lg">
              <Zap className="size-5" />
              Start Typing
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;

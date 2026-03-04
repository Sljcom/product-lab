import { Button } from "@/components/ui/button";
import { Footer } from "@/components/layout/footer";
import { Zap, Users, Trophy, Target, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b border-gray-100 dark:border-gray-800">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-emerald-600" />
            <span className="text-lg font-bold">SprintFit</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Log In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Sign Up Free</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-4 pb-20 pt-16 text-center sm:pt-24">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl">
            Fitness is better{" "}
            <span className="text-emerald-600">together</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600 dark:text-gray-400">
            Create or join fitness challenges, compete with friends on leaderboards,
            earn XP, and stay motivated. Turn working out into a multiplayer game.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href="/signup">
              <Button size="lg">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/challenges">
              <Button variant="secondary" size="lg">
                Browse Challenges
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-gray-100 bg-gray-50 py-16 dark:border-gray-800 dark:bg-gray-900/50">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="mb-10 text-center text-2xl font-bold text-gray-900 dark:text-gray-100">
              How it works
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Target,
                  title: "Create a Challenge",
                  desc: "7-day plank, 30-day steps, or make your own. Set the rules in 30 seconds.",
                },
                {
                  icon: Users,
                  title: "Invite Friends",
                  desc: "Share a link. They join instantly. No complicated setup.",
                },
                {
                  icon: Trophy,
                  title: "Compete & Log",
                  desc: "Log daily activity in 2 taps. Watch the leaderboard update in real time.",
                },
                {
                  icon: Zap,
                  title: "Earn XP & Badges",
                  desc: "Level up, unlock badges, maintain streaks. Stay motivated with rewards.",
                },
              ].map((feature) => (
                <div key={feature.title} className="text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/20">
                    <feature.icon className="h-6 w-6 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="mx-auto max-w-xl px-4 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Ready to start your first challenge?
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Free forever. No credit card required.
            </p>
            <Link href="/signup" className="mt-6 inline-block">
              <Button size="lg">
                Sign Up Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

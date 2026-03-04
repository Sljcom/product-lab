import { Link } from "react-router-dom";
import {
  Zap,
  BookOpen,
  Flame,
  Trophy,
  DollarSign,
  ChefHat,
  Wrench,
  Car,
  Heart,
  Users,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const CATEGORIES = [
  { icon: DollarSign, label: "Finance", color: "bg-emerald-100 text-emerald-600" },
  { icon: ChefHat, label: "Cooking", color: "bg-orange-100 text-orange-600" },
  { icon: Wrench, label: "Home Repair", color: "bg-blue-100 text-blue-600" },
  { icon: Car, label: "Car Care", color: "bg-red-100 text-red-600" },
  { icon: Heart, label: "Health", color: "bg-pink-100 text-pink-600" },
  { icon: Users, label: "Social Skills", color: "bg-violet-100 text-violet-600" },
];

const STEPS = [
  {
    icon: BookOpen,
    title: "Pick a Sprint",
    description: "Choose from dozens of practical life skill sprints across 6 categories",
  },
  {
    icon: Zap,
    title: "Learn 5 Min/Day",
    description: "Flashcard-style lessons with quizzes. Bite-sized knowledge that sticks.",
  },
  {
    icon: Trophy,
    title: "Master Skills",
    description: "Track streaks, earn XP, and level up. Spaced repetition ensures you actually remember.",
  },
];

export function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 pb-16 pt-20 text-center">
        <div className="flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700">
          <Zap className="size-4 fill-current" />
          Learn life skills in 5 minutes a day
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Duolingo for
          <span className="text-primary-600"> Adulting</span>
        </h1>
        <p className="max-w-xl text-lg text-gray-500">
          Master cooking, personal finance, home repair, car maintenance, and
          more through bite-sized daily sessions with gamified learning.
        </p>
        <div className="flex gap-3">
          <Link to="/signup">
            <Button size="lg">
              Start Learning &mdash; Free
              <ArrowRight className="ml-2 size-5" />
            </Button>
          </Link>
          <Link to="/pricing">
            <Button variant="secondary" size="lg">
              See Plans
            </Button>
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
            Skills You&apos;ll Master
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <Card key={cat.label} className="flex flex-col items-center gap-3 text-center" padding="lg">
                <div className={`flex size-12 items-center justify-center rounded-full ${cat.color}`}>
                  <cat.icon className="size-6" />
                </div>
                <span className="font-semibold text-gray-800">{cat.label}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
            How It Works
          </h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.title} className="flex flex-col items-center text-center">
                <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                  <step.icon className="size-7" />
                </div>
                <span className="mb-1 text-xs font-bold text-primary-600">
                  Step {i + 1}
                </span>
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gamification */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
          <Flame className="size-12 fill-orange-500 text-orange-500" />
          <h2 className="text-2xl font-bold text-gray-900">
            Stay Motivated with Streaks & XP
          </h2>
          <p className="max-w-lg text-gray-500">
            Earn XP for every card and quiz. Build daily streaks. Level up and
            earn badges as you master new skills. Learning has never been this
            addictive.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Ready to Start Adulting?
          </h2>
          <p className="text-gray-500">
            Free to start. No credit card required.
          </p>
          <Link to="/signup">
            <Button size="lg">
              Create Free Account
              <ArrowRight className="ml-2 size-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

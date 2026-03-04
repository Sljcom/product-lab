import { Link } from "react-router-dom";
import { Zap, Brain, Users, Timer, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Header */}
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2 text-lg font-bold text-indigo-600">
          <Zap size={24} />
          <span>QuizCraft</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/join">
            <Button size="sm" variant="ghost">
              Join Game
            </Button>
          </Link>
          <Link to="/signin">
            <Button size="sm" variant="secondary">
              Sign In
            </Button>
          </Link>
          <Link to="/signup">
            <Button size="sm">Sign Up Free</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:py-24">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Create Live Trivia
          <span className="block text-indigo-600">In Seconds with AI</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Enter any topic, AI generates the quiz, share a link — everyone plays
          instantly. No downloads, no sign-ups for players. Free forever.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link to="/signup">
            <Button size="lg">
              Create a Quiz Free
              <ArrowRight size={18} />
            </Button>
          </Link>
          <Link to="/join">
            <Button size="lg" variant="secondary">
              Join a Game
            </Button>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-12 text-center text-2xl font-bold text-gray-900">
          How It Works
        </h2>
        <div className="grid gap-8 sm:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <Brain size={24} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              1. AI Generates Questions
            </h3>
            <p className="text-sm text-gray-600">
              Type any topic — "90s movies", "world geography", "JavaScript" — and
              AI creates a full quiz in seconds.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <Users size={24} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              2. Share a Link
            </h3>
            <p className="text-sm text-gray-600">
              Get a join code or link. Friends, students, or teammates join
              instantly — no app download, no account needed.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <Timer size={24} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              3. Play in Real-Time
            </h3>
            <p className="text-sm text-gray-600">
              Compete live with countdown timers, speed bonuses, and a live
              leaderboard. Fun, fast, and competitive.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
            Why QuizCraft?
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "AI-Powered Questions",
                desc: "Generate quiz questions from any topic in seconds. No more hours of manual question writing.",
              },
              {
                title: "Zero Download",
                desc: "Players join via link or code — works on any device with a browser. No app store visit.",
              },
              {
                title: "Free for 20 Players",
                desc: "Host games with up to 20 players for free. Perfect for friend groups and classrooms.",
              },
              {
                title: "Team Mode",
                desc: "Split into teams for pub quiz style play. Team scoring with individual leaderboards.",
              },
              {
                title: "1/10th the Price of Kahoot",
                desc: "Pro at $4.99/mo vs Kahoot's $10-500/mo. Same features, fraction of the cost.",
              },
              {
                title: "Adult-Friendly Design",
                desc: "Clean, modern UI that works for game nights, corporate events, and pub quizzes — not just classrooms.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-gray-200 p-5"
              >
                <h3 className="mb-2 font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Ready to host your first quiz?
        </h2>
        <p className="mt-3 text-gray-600">
          It's free. Takes 60 seconds. No credit card required.
        </p>
        <Link to="/signup">
          <Button size="lg" className="mt-6">
            Get Started Free
            <ArrowRight size={18} />
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Zap size={16} />
            QuizCraft
          </div>
          <div className="flex gap-4 text-sm text-gray-500">
            <Link to="/privacy" className="hover:text-gray-700">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;

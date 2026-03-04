import { useNavigate } from "react-router-dom";
import { Mic, Sparkles, BarChart3, Shield, Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { useAuthStore } from "@/stores/authStore";
import { useEffect } from "react";
import { PREMIUM_PRICE_MONTHLY, PREMIUM_PRICE_YEARLY } from "@/lib/constants";

const FEATURES = [
  {
    icon: Mic,
    title: "Voice-First Journaling",
    description:
      "Just talk. 60 seconds is all you need to create a beautifully formatted journal entry.",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: Sparkles,
    title: "AI Mood Detection",
    description:
      "Your mood is automatically detected from what you say — no manual ratings or emoji tapping.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: BarChart3,
    title: "Mood Dashboard",
    description:
      "Track your emotional patterns over time with weekly and monthly mood visualizations.",
    color: "bg-teal-100 text-teal-600",
  },
  {
    icon: Shield,
    title: "Privacy-First",
    description:
      "Your journal is yours. Local transcription, encrypted sync, and full data export anytime.",
    color: "bg-green-100 text-green-600",
  },
];

function LandingPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (user) {
      navigate("/journal", { replace: true });
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-100 px-4 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-indigo-600">
              <Mic className="size-4 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">
              VoiceJournal
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/signin")}
            >
              Sign In
            </Button>
            <Button size="sm" onClick={() => navigate("/signup")}>
              Get Started
            </Button>
          </div>
        </div>
      </header>

      <section className="px-4 py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Journal by speaking.
            <br />
            <span className="text-indigo-600">60 seconds is all you need.</span>
          </h1>
          <p className="mt-6 text-lg text-gray-500">
            VoiceJournal turns your voice into beautifully formatted journal
            entries with automatic mood tracking. No writing. No tapping
            emojis. Just talk.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" onClick={() => navigate("/signup")}>
              Start Journaling Free
            </Button>
            <p className="text-sm text-gray-400">No credit card required</p>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-gray-900">
            How It Works
          </h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex gap-4">
                  <div
                    className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${feature.color}`}
                  >
                    <Icon className="size-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-12 text-2xl font-bold text-gray-900">
            Simple Pricing
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-6 text-left">
              <h3 className="text-lg font-semibold text-gray-900">Free</h3>
              <p className="mt-1 text-3xl font-bold text-gray-900">
                $0<span className="text-base font-normal text-gray-400">/mo</span>
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "3 voice entries per week",
                  "Basic transcription",
                  "Simple mood tag",
                  "7-day entry history",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="size-4 text-gray-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => navigate("/signup")}
                >
                  Get Started
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-indigo-600 p-6 text-left relative">
              <div className="absolute -top-3 left-6 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-medium text-white">
                Most Popular
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Premium</h3>
              <p className="mt-1 text-3xl font-bold text-gray-900">
                ${PREMIUM_PRICE_MONTHLY}
                <span className="text-base font-normal text-gray-400">/mo</span>
              </p>
              <p className="text-xs text-gray-400">
                or ${PREMIUM_PRICE_YEARLY}/year (save 37%)
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {[
                  "Unlimited voice entries",
                  "AI mood detection",
                  "Weekly mood insights",
                  "Full entry history",
                  "Cloud sync",
                  "Export & custom tags",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="size-4 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button fullWidth onClick={() => navigate("/signup")}>
                  Start Free Trial
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 px-4 py-8 text-center">
        <div className="mx-auto max-w-5xl flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} VoiceJournal
          </p>
          <div className="flex gap-4 text-sm text-gray-400">
            <a href="/privacy" className="hover:text-gray-600">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-gray-600">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;

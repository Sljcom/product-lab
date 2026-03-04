import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Leaf, Moon, BarChart3, Sparkles } from "lucide-react";
import Button from "@/components/Button";

const FEATURES = [
  {
    icon: BarChart3,
    title: "Consistency Score",
    desc: "A rolling 30-day percentage that never resets to zero.",
  },
  {
    icon: Moon,
    title: "Grace Days",
    desc: "Having an off day? No penalty. Life happens.",
  },
  {
    icon: Leaf,
    title: "Growing Garden",
    desc: "Watch your habits bloom. Nothing dies.",
  },
  {
    icon: Sparkles,
    title: "ADHD-Friendly",
    desc: "Celebration animations, simplified views, gentle nudges.",
  },
];

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <header className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{"\u{1F331}"}</span>
          <span className="font-bold text-lg text-gray-900 dark:text-white">NudgeHabit</span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate("/auth")}>
          Sign In
        </Button>
      </header>

      <main className="flex-1 px-6 py-12 max-w-lg mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
            No streaks. No shame.
            <br />
            <span className="text-green-600 dark:text-green-400">Just gentle progress.</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-sm mx-auto">
            A habit tracker that celebrates your wins and forgives your off days.
          </p>
          <Button size="lg" onClick={() => navigate("/onboarding")}>
            Start Growing — Free
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-16 grid gap-6"
        >
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-4 text-left rounded-2xl bg-white dark:bg-gray-800 p-5 border border-gray-100 dark:border-gray-700"
            >
              <div className="flex-shrink-0 size-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Icon className="size-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <a
            href="/privacy"
            className="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 underline"
          >
            Privacy Policy
          </a>
        </div>
      </main>
    </div>
  );
}

export default Landing;

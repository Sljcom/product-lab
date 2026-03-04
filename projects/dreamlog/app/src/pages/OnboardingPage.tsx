import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sparkles, Shield, ChevronRight, Check } from "lucide-react";
import { Logo } from "@/components/illustrations/Logo";
import { NightSky } from "@/components/illustrations/NightSky";
import { Button } from "@/components/ui/Button";
import { initDefaultHabits } from "@/lib/db/habits";
import { saveSettings } from "@/lib/db/settings";
import { useAppStore } from "@/stores/useAppStore";
import type { Habit } from "@/types/habit";

const SLIDES = [
  {
    icon: Moon,
    title: "Track your sleep in 30 seconds",
    description:
      "Every morning, log how you slept and what you did yesterday. Quick taps, no typing needed.",
  },
  {
    icon: Sparkles,
    title: "AI discovers your patterns",
    description:
      "After 14 days, DreamLog finds correlations between your habits and sleep quality. Like a sleep scientist in your pocket.",
  },
  {
    icon: Shield,
    title: "Your data never leaves your phone",
    description:
      "Everything is stored locally on your device. No account needed, no cloud, no tracking. 100% private.",
  },
];

export function OnboardingPage() {
  const navigate = useNavigate();
  const setOnboardingComplete = useAppStore((s) => s.setOnboardingComplete);
  const [step, setStep] = useState<"slides" | "habits">("slides");
  const [slideIndex, setSlideIndex] = useState(0);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [selectedHabitIds, setSelectedHabitIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    void initDefaultHabits().then((h) => {
      setHabits(h);
      setSelectedHabitIds(new Set(h.map((habit) => habit.id)));
    });
  }, []);

  function handleNextSlide() {
    if (slideIndex < SLIDES.length - 1) {
      setSlideIndex(slideIndex + 1);
    } else {
      setStep("habits");
    }
  }

  function toggleHabit(id: string) {
    setSelectedHabitIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  async function handleFinish() {
    await saveSettings({ onboardingComplete: true });
    setOnboardingComplete(true);
    navigate("/log");
  }

  if (step === "slides") {
    const slide = SLIDES[slideIndex];
    if (!slide) return null;
    const SlideIcon = slide.icon;

    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-6">
        <Logo className="mb-12 h-8" />

        <AnimatePresence mode="wait">
          <motion.div
            key={slideIndex}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-8 flex size-24 items-center justify-center rounded-full bg-lavender/10">
              <SlideIcon className="size-12 text-lavender-light" />
            </div>
            <h2 className="text-2xl font-bold text-moonlight">
              {slide.title}
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex items-center gap-2">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === slideIndex
                  ? "w-6 bg-lavender"
                  : "w-1.5 bg-dusk-light"
              }`}
            />
          ))}
        </div>

        <Button className="mt-8 w-full max-w-xs" onClick={handleNextSlide}>
          {slideIndex < SLIDES.length - 1 ? (
            <>
              Next <ChevronRight className="size-4" />
            </>
          ) : (
            "Choose Your Habits"
          )}
        </Button>

        <button
          onClick={() => setStep("habits")}
          className="mt-3 text-xs text-mist hover:text-moonlight"
        >
          Skip intro
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col px-6 py-8">
      <NightSky className="mx-auto mb-6 h-32 w-32 opacity-50" />

      <h2 className="text-center text-xl font-bold text-moonlight">
        What affects your sleep?
      </h2>
      <p className="mt-2 text-center text-sm text-mist">
        Choose the habits you want to track. You can always change these later.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {habits.map((habit) => (
          <button
            key={habit.id}
            onClick={() => toggleHabit(habit.id)}
            className={`flex items-center gap-3 rounded-2xl p-4 transition-all ${
              selectedHabitIds.has(habit.id)
                ? "bg-lavender/15 ring-1 ring-lavender/30"
                : "bg-dusk hover:bg-dusk-light"
            }`}
          >
            <div
              className={`flex size-8 items-center justify-center rounded-full ${
                selectedHabitIds.has(habit.id)
                  ? "bg-lavender"
                  : "bg-dusk-light"
              }`}
            >
              {selectedHabitIds.has(habit.id) && (
                <Check className="size-4 text-white" />
              )}
            </div>
            <span
              className={`text-sm font-medium ${
                selectedHabitIds.has(habit.id)
                  ? "text-lavender-light"
                  : "text-mist"
              }`}
            >
              {habit.name}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <Button
          className="w-full"
          size="lg"
          onClick={() => void handleFinish()}
          disabled={selectedHabitIds.size === 0}
        >
          Start Logging
        </Button>
      </div>
    </div>
  );
}

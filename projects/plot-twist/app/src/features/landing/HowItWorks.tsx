import { motion } from "framer-motion";
import { PenLine, Sparkles, Trophy } from "lucide-react";
import Card from "@/components/Card";

const STEPS = [
  {
    icon: PenLine,
    title: "Set the Scene",
    description: "One player picks a wild story setup. Everyone reads it on their phone.",
    color: "text-violet-400",
  },
  {
    icon: Sparkles,
    title: "Write the Twist",
    description: "Everyone writes their own plot twist ending. Get creative. Get weird.",
    color: "text-pink-500",
  },
  {
    icon: Trophy,
    title: "Vote & Win",
    description: "All twists are revealed. Vote for the best one. Points for laughs.",
    color: "text-orange-500",
  },
];

function HowItWorks() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="font-heading text-2xl font-bold text-center mb-10">
          How It Works
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
            >
              <Card className="h-full text-center p-6">
                <div className="flex flex-col items-center gap-3">
                  <div className="rounded-full bg-slate-soft p-3">
                    <step.icon className={`size-6 ${step.color}`} />
                  </div>
                  <h3 className="font-heading font-semibold text-lg">{step.title}</h3>
                  <p className="text-sm text-lavender">{step.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;

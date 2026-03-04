import { motion } from "framer-motion";

const steps = [
  {
    icon: "🎯",
    title: "Create a Room",
    description:
      "Pick your game, choose a scoring format, and get a shareable room code in seconds.",
  },
  {
    icon: "📱",
    title: "Share the Link",
    description:
      "Send the link or show the QR code — players join instantly from any device. No downloads needed.",
  },
  {
    icon: "🏆",
    title: "Score Together",
    description:
      "Everyone tracks scores from their own phone, synced in real-time. See the winner with confetti!",
  },
];

function HowItWorks() {
  return (
    <section className="py-16">
      <h2 className="mb-12 text-center text-3xl font-bold text-slate-900">
        How It Works
      </h2>
      <div className="grid gap-8 sm:grid-cols-3">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.15 }}
            className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
          >
            <span className="mb-3 text-4xl">{step.icon}</span>
            <h3 className="mb-2 text-lg font-semibold text-slate-900">
              {step.title}
            </h3>
            <p className="text-sm text-slate-600">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;

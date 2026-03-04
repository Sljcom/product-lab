import { motion } from "framer-motion";
import HeroIllustration from "@/components/illustrations/HeroIllustration";

function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-violet-500/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-pink-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4">
        <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:text-left lg:gap-12">
          <div className="flex-1 space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Write the twist.{" "}
              <span className="bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
                Vote the best.
              </span>{" "}
              Laugh forever.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-lg text-lavender max-w-xl mx-auto lg:mx-0"
            >
              A free party game for your phone. One player sets up the story, everyone writes
              the plot twist, then you vote on the best one. No app. No sign-up. Just laughs.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <HeroIllustration className="w-56 h-56 sm:w-64 sm:h-64" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

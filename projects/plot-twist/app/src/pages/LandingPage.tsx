import { motion } from "framer-motion";
import HeroSection from "@/features/landing/HeroSection";
import HowItWorks from "@/features/landing/HowItWorks";
import CreateRoom from "@/features/lobby/CreateRoom";
import JoinRoom from "@/features/lobby/JoinRoom";
import Footer from "@/components/Footer";
import { PROMPT_COUNT } from "@/lib/prompts";

function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <HeroSection />

        {/* Create / Join section */}
        <section className="py-8 pb-16">
          <div className="mx-auto max-w-4xl px-4">
            <div className="grid gap-6 sm:grid-cols-2">
              <CreateRoom />
              <JoinRoom />
            </div>
          </div>
        </section>

        <HowItWorks />

        {/* Stats strip */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-12 border-t border-slate-soft/30"
        >
          <div className="mx-auto max-w-4xl px-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-heading text-2xl font-bold text-violet-400">
                  {PROMPT_COUNT}+
                </p>
                <p className="text-xs text-lavender mt-1">Story Prompts</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-pink-500">3-8</p>
                <p className="text-xs text-lavender mt-1">Players per Room</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-orange-500">Free</p>
                <p className="text-xs text-lavender mt-1">No Sign-up Required</p>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
}

export default LandingPage;

import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col items-center py-16 text-center sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="mb-4 inline-block text-6xl sm:text-7xl">🎲</span>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Score Together,{" "}
          <span className="text-indigo-500">From Every Phone</span>
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-600">
          The easiest way to track scores at game night. Share a link, everyone
          joins from their phone — no downloads, no sign-ups. Real-time scoring
          that just works.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button size="lg" onClick={() => navigate("/create")}>
            Create a Game Room
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate("/join")}
          >
            Join a Room
          </Button>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroSection;

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { ExternalLink, Globe } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Background gradient */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary-100 opacity-30 blur-3xl" />
      </div>

      <motion.div
        className="mx-auto max-w-3xl text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-heading text-4xl font-bold leading-tight text-text-primary sm:text-5xl md:text-6xl">
          Your web,{" "}
          <span className="text-primary-500">beautifully organized</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-text-secondary">
          Save any link, organize into curated collections, and share them with
          the world. Like Spotify playlists, but for the web.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link to="/signup">
            <Button size="lg">Get Started Free</Button>
          </Link>
          <Link to="/explore">
            <Button variant="secondary" size="lg">
              Explore Drops
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Preview cards mockup */}
      <motion.div
        className="mx-auto mt-16 max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="rounded-xl border border-border bg-surface p-4 shadow-card-hover sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <div className="size-3 rounded-full bg-coral-400" />
            <div className="size-3 rounded-full bg-amber-400" />
            <div className="size-3 rounded-full bg-success" />
            <span className="ml-2 text-sm font-medium text-text-secondary">
              Design Inspiration
            </span>
            <Globe className="ml-auto size-4 text-text-tertiary" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { title: "Awwwards", domain: "awwwards.com", color: "bg-primary-100" },
              { title: "Typewolf", domain: "typewolf.com", color: "bg-coral-100" },
              { title: "Mobbin", domain: "mobbin.com", color: "bg-amber-100" },
              { title: "Color Hunt", domain: "colorhunt.co", color: "bg-primary-50" },
              { title: "Dribbble", domain: "dribbble.com", color: "bg-coral-50" },
              { title: "Refactoring UI", domain: "refactoringui.com", color: "bg-amber-50" },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-border bg-surface p-3 transition-shadow hover:shadow-card-hover"
              >
                <div
                  className={`mb-2 h-16 rounded-md ${item.color} flex items-center justify-center`}
                >
                  <ExternalLink className="size-5 text-text-tertiary" />
                </div>
                <p className="text-xs font-semibold text-text-primary truncate">
                  {item.title}
                </p>
                <p className="text-[11px] text-text-tertiary">{item.domain}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface-900 pb-20 pt-24 sm:pb-28 sm:pt-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-brand-900)_0%,_transparent_50%)] opacity-40" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
            </span>
            Open source & free to start
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Never write a{" "}
            <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">
              changelog
            </span>{" "}
            again
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg leading-relaxed text-slate-400 sm:text-xl">
            ShipLog auto-generates beautiful changelogs from your git commits and
            PRs. Connect your repo, get a polished changelog in 60 seconds.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/auth/login">
              <Button size="lg" className="gap-2">
                <Github size={18} />
                Get Started with GitHub
              </Button>
            </Link>
            <Link href="#demo">
              <Button variant="ghost" size="lg" className="text-slate-300 hover:text-white">
                See it in action
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>

          {/* Social proof line */}
          <p className="mt-8 text-sm text-slate-500">
            Free tier includes 1 project &middot; No credit card required
          </p>
        </div>
      </div>
    </section>
  );
}

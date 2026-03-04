import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import Button from "@/components/ui/Button";
import RadarSweep from "@/components/icons/RadarSweep";

function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-radar-600/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface-card px-3 py-1 text-xs font-medium text-text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-grade-a" />
              Trusted by 500+ non-technical founders
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              Your codebase has a{" "}
              <span className="text-radar-500">credit score.</span>
              <br />
              Do you know what it is?
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-secondary lg:text-xl">
              CodeRadar scans your GitHub repository and translates code health
              into plain English — no technical knowledge required.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/auth">
                <Button size="lg" className="w-full sm:w-auto">
                  Scan My Code Free
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/demo">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <Play size={18} />
                  See a Demo
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex-shrink-0">
            <RadarSweep className="h-64 w-64 lg:h-80 lg:w-80" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

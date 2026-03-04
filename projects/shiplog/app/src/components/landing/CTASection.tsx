import Link from "next/link";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-surface-900 py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--color-brand-900)_0%,_transparent_60%)] opacity-30" />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Stop writing changelogs by hand
        </h2>
        <p className="mt-4 text-lg text-slate-400">
          Join developers who save hours every release cycle. Connect your repo and
          get your first changelog in 60 seconds.
        </p>
        <div className="mt-8">
          <Link href="/auth/login">
            <Button size="lg" className="gap-2">
              <Github size={18} />
              Get Started — Free
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

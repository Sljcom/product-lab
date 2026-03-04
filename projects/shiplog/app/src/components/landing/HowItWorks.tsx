import { GitBranch, Sparkles, Globe } from "lucide-react";

const STEPS = [
  {
    icon: GitBranch,
    title: "Connect your repo",
    description:
      "One-click GitHub OAuth. Select a repository and ShipLog reads your commit history and merged PRs.",
  },
  {
    icon: Sparkles,
    title: "AI generates your changelog",
    description:
      "Our AI turns messy commit messages into polished, categorized release notes. Edit anything before publishing.",
  },
  {
    icon: Globe,
    title: "Publish & share",
    description:
      "Get a beautiful public changelog page with SEO. Embed a 'What's New' widget in your app. Done.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Changelog in 60 seconds
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
            Three steps. Zero config. From messy commits to polished release notes.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative text-center">
                {/* Step number */}
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                  <Icon size={24} />
                </div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Step {i + 1}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

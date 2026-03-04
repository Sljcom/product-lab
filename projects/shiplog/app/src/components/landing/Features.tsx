import { Zap, Shield, Code2, Palette, Rss, BarChart3 } from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    title: "AI-Powered Generation",
    description: "Turn messy commit messages into polished, categorized release notes automatically.",
  },
  {
    icon: Code2,
    title: "Developer-First",
    description: "GitHub-native. Connect your repo and get changelogs without leaving your workflow.",
  },
  {
    icon: Palette,
    title: "Beautiful Public Pages",
    description: "SEO-optimized changelog pages that look great. Custom domains on Pro.",
  },
  {
    icon: Shield,
    title: "Full Control",
    description: "Edit every entry before publishing. Markdown editor with live preview.",
  },
  {
    icon: Rss,
    title: "RSS & Widget",
    description: "Auto-generated RSS feed. Embeddable 'What's New' widget for your app.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "See which releases get the most views. Understand what users care about.",
  },
] as const;

export function Features() {
  return (
    <section id="features" className="bg-slate-50 py-20 dark:bg-surface-950 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything you need to ship changelogs
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
            Built by developers, for developers. No bloat, no complexity.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-lg border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-surface-800 dark:hover:border-slate-600"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

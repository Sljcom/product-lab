import { Badge } from "@/components/ui/Badge";

const DEMO_RELEASES = [
  {
    version: "v2.4.0",
    date: "February 15, 2026",
    entries: [
      { category: "feature" as const, title: "Added dark mode support across the entire dashboard" },
      { category: "feature" as const, title: "New webhook integration for Slack notifications" },
      { category: "improvement" as const, title: "Search now returns results 3x faster with fuzzy matching" },
      { category: "fix" as const, title: "Fixed file upload timeout for assets larger than 50MB" },
    ],
  },
  {
    version: "v2.3.1",
    date: "February 8, 2026",
    entries: [
      { category: "fix" as const, title: "Resolved authentication loop on expired sessions" },
      { category: "security" as const, title: "Patched XSS vulnerability in markdown renderer" },
      { category: "improvement" as const, title: "Reduced cold start time by 40% with lazy loading" },
    ],
  },
  {
    version: "v2.3.0",
    date: "January 30, 2026",
    entries: [
      { category: "feature" as const, title: "Custom domain support for public changelog pages" },
      { category: "breaking" as const, title: "API v1 deprecated — migrate to v2 by March 1st" },
      { category: "improvement" as const, title: "Redesigned project settings with tabbed navigation" },
    ],
  },
];

export function DemoChangelog() {
  return (
    <section id="demo" className="bg-slate-50 py-20 dark:bg-surface-950 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            See what you get
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
            This is what your public changelog looks like. Beautiful, searchable, auto-generated.
          </p>
        </div>

        {/* Demo preview */}
        <div className="mx-auto mt-12 max-w-2xl">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-surface-800">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-surface-900">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-600" />
                <div className="h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-600" />
                <div className="h-3 w-3 rounded-full bg-slate-300 dark:bg-slate-600" />
              </div>
              <div className="mx-auto rounded-md bg-white px-4 py-1 text-xs text-slate-500 dark:bg-surface-800 dark:text-slate-400">
                shiplog.dev/acme/web-app
              </div>
            </div>

            {/* Changelog content */}
            <div className="p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Web App Changelog
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                All notable changes to this project.
              </p>

              <div className="mt-8 space-y-8">
                {DEMO_RELEASES.map((release) => (
                  <div key={release.version}>
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-brand-50 px-2.5 py-1 font-mono text-sm font-semibold text-brand-700 dark:bg-brand-500/10 dark:text-brand-400">
                        {release.version}
                      </span>
                      <span className="text-sm text-slate-400 dark:text-slate-500">
                        {release.date}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {release.entries.map((entry) => (
                        <li
                          key={entry.title}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <Badge variant={entry.category} className="mt-0.5 shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">
                            {entry.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

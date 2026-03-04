import { GitBranch, ScanLine, BarChart3 } from "lucide-react";

interface Step {
  icon: React.ReactNode;
  title: string;
  description: string;
  number: string;
}

const steps: Step[] = [
  {
    icon: <GitBranch size={28} strokeWidth={1.75} />,
    title: "Connect",
    description:
      "Sign in with GitHub and pick a repository. We only need read-only access — your code stays safe.",
    number: "01",
  },
  {
    icon: <ScanLine size={28} strokeWidth={1.75} />,
    title: "Scan",
    description:
      "Our engine checks security, dependencies, code quality, and test coverage in under 90 seconds.",
    number: "02",
  },
  {
    icon: <BarChart3 size={28} strokeWidth={1.75} />,
    title: "Understand",
    description:
      "Get a Ship Confidence Score and letter grades — all explained in plain English, no jargon.",
    number: "03",
  },
];

function HowItWorks() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            How it works
          </h2>
          <p className="mt-3 text-base text-text-secondary">
            From repo to results in under 3 minutes.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-xl border border-surface-border bg-surface-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20"
            >
              <span className="absolute right-4 top-4 font-mono text-4xl font-bold text-surface-border">
                {step.number}
              </span>
              <div className="mb-4 inline-flex rounded-lg bg-radar-600/10 p-3 text-radar-400">
                {step.icon}
              </div>
              <h3 className="text-lg font-semibold text-text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;

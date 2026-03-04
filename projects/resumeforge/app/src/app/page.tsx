import Link from "next/link";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Tailor your resume to{" "}
            <span className="text-primary">any job</span> in 60 seconds
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Upload your resume, paste a job description, and get a perfectly
            tailored resume with ATS keyword matching and a visual match score.
            No signup required.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/tailor">
              <Button size="lg">Try It Free &mdash; No Signup</Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline" size="lg">
                View Pricing
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            3 free tailorings per month. No credit card needed.
          </p>
        </div>
      </section>

      {/* Match Score Demo */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            See your ATS match score instantly
          </h2>
          <p className="mt-3 text-gray-600">
            Our AI analyzes your resume against the job description and shows
            you exactly how well you match — before and after tailoring.
          </p>
          <div className="mt-10 flex flex-col items-center gap-8 sm:flex-row sm:justify-center">
            <ScoreCard label="Before" score={52} color="text-match-low" />
            <div className="text-3xl font-bold text-gray-300">&rarr;</div>
            <ScoreCard label="After" score={89} color="text-match-high" />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            How it works
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            <StepCard
              step={1}
              title="Upload your resume"
              description="Drag & drop a PDF or DOCX, or just paste the text. We parse it instantly."
            />
            <StepCard
              step={2}
              title="Paste the job description"
              description="Copy and paste the full job listing. Our AI extracts every key requirement."
            />
            <StepCard
              step={3}
              title="Get your tailored resume"
              description="See a side-by-side comparison with highlighted changes and improved ATS match score. Download as PDF or DOCX."
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            Why ResumeForge?
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <FeatureCard
              title="Visual ATS Match Score"
              description="See exactly how well your resume matches the job description with a color-coded score from 0-100%."
            />
            <FeatureCard
              title="Human-Sounding Rewrites"
              description="Our AI rewrites bullet points to naturally incorporate keywords — not robotic keyword stuffing."
            />
            <FeatureCard
              title="Privacy First"
              description="Your resume data is auto-deleted after 30 days. We never use your data for AI training."
            />
            <FeatureCard
              title="Aggressive Pricing"
              description="$4.99/mo for unlimited tailorings vs $29-49/mo for competitors. Or $39.99 for lifetime access."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary px-4 py-16 text-center text-white">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold">
            Stop sending generic resumes
          </h2>
          <p className="mt-3 text-blue-100">
            Join thousands of job seekers who tailor their resume for every
            application — in seconds, not hours.
          </p>
          <Link href="/tailor">
            <Button
              variant="secondary"
              size="lg"
              className="mt-6 bg-white text-primary hover:bg-gray-100"
            >
              Start Tailoring — Free
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

function ScoreCard({
  label,
  score,
  color,
}: {
  label: string;
  score: number;
  color: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className={`mt-2 text-5xl font-extrabold ${color}`}>{score}%</p>
      <p className="mt-1 text-xs text-gray-400">ATS Match Score</p>
    </div>
  );
}

function StepCard({
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
        {step}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
    </div>
  );
}

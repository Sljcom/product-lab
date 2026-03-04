import { Link } from "react-router-dom";
import { BookOpen, FileDown, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import HeroIllustration from "@/components/illustrations/HeroIllustration";

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-aged bg-cream p-6 shadow-card">
      <div className="mb-4 inline-flex rounded-xl bg-amber-muted p-3">
        <Icon className="h-6 w-6 text-amber-story" />
      </div>
      <h3
        className="mb-2 text-lg font-bold text-inkwell"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        {title}
      </h3>
      <p className="text-sm text-sepia font-sans leading-relaxed">{description}</p>
    </div>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-24">
        <div className="flex flex-col items-center lg:flex-row lg:items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-muted px-4 py-1.5 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-amber-story" />
              <span className="text-xs font-medium text-amber-deep font-sans">
                No AI. No download. Free to start.
              </span>
            </div>

            <h1
              className="text-5xl lg:text-6xl font-bold text-inkwell leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Build a story{" "}
              <span className="text-amber-story">together.</span>
              <br />
              Export a book to{" "}
              <span className="text-forest">keep.</span>
            </h1>

            <p className="text-xl text-sepia font-sans mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Write branching &ldquo;choose your adventure&rdquo; stories with your kids
              — then export them as beautiful PDF books to print and keep forever.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/signup">
                <Button variant="primary" size="lg">
                  Start for free — no download needed
                </Button>
              </Link>
              <Link to="/read/magical-library-demo">
                <Button variant="secondary" size="lg">
                  <BookOpen className="h-5 w-5" />
                  Try a sample story
                </Button>
              </Link>
            </div>

            <p className="mt-5 text-xs text-sepia-light font-sans">
              Free forever for up to 3 stories. No credit card required.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-1 flex justify-center"
          >
            <HeroIllustration className="w-full max-w-md" />
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream border-y border-aged py-20">
        <div className="mx-auto max-w-5xl px-4">
          <h2
            className="text-center text-3xl font-bold text-inkwell mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            How StoryDeck works
          </h2>
          <p className="text-center text-sepia font-sans mb-12 max-w-xl mx-auto">
            From first scene to printed book in an afternoon.
          </p>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Write the opening",
                desc: "Set the scene and create the first choice. Where does the story begin?",
              },
              {
                step: "2",
                title: "Kids make choices",
                desc: "Sit with your kids as they pick which direction the story goes. Then write that branch together.",
              },
              {
                step: "3",
                title: "Export your book",
                desc: "When the story is ready, export it as a beautiful illustrated PDF — print it, share it, keep it.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-story text-white text-xl font-bold mb-4"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  {step}
                </div>
                <h3
                  className="text-lg font-bold text-inkwell mb-2"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {title}
                </h3>
                <p className="text-sm text-sepia font-sans leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <h2
          className="text-center text-3xl font-bold text-inkwell mb-12"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Everything families need
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            icon={BookOpen}
            title="Branching stories"
            description="Every choice matters. Kids stay engaged because the story becomes theirs."
          />
          <FeatureCard
            icon={FileDown}
            title="PDF export"
            description="Generate a beautiful illustrated PDF book. Print it. Mail it. Keep it forever."
          />
          <FeatureCard
            icon={Users}
            title="Family-first design"
            description="Built for parents and kids together — not an AI tool, real human storytelling."
          />
          <FeatureCard
            icon={Sparkles}
            title="No AI content"
            description="Your story, your words. Kids develop creativity, not AI-dependence."
          />
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-cream border-t border-aged py-20" id="pricing">
        <div className="mx-auto max-w-3xl px-4">
          <h2
            className="text-center text-3xl font-bold text-inkwell mb-12"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Simple, fair pricing
          </h2>

          <div className="grid gap-6 sm:grid-cols-2">
            {/* Free */}
            <div className="rounded-2xl border border-aged bg-parchment p-8">
              <p className="text-sm font-medium text-sepia-light uppercase tracking-wide mb-2 font-sans">Free</p>
              <p className="text-4xl font-bold text-inkwell mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>$0</p>
              <p className="text-sm text-sepia font-sans mb-6">Forever, no card needed</p>
              <ul className="space-y-3 text-sm text-sepia font-sans mb-8">
                <li className="flex items-center gap-2"><span className="text-forest">&#10003;</span> Up to 3 stories</li>
                <li className="flex items-center gap-2"><span className="text-forest">&#10003;</span> 10 scenes per story</li>
                <li className="flex items-center gap-2"><span className="text-forest">&#10003;</span> 1 PDF export/month</li>
                <li className="flex items-center gap-2"><span className="text-forest">&#10003;</span> Share story links</li>
              </ul>
              <Link to="/signup">
                <Button variant="secondary" size="md" className="w-full">
                  Get started free
                </Button>
              </Link>
            </div>

            {/* Pro */}
            <div className="rounded-2xl border-2 border-amber-story bg-amber-muted p-8">
              <p className="text-sm font-medium text-amber-deep uppercase tracking-wide mb-2 font-sans">Family Plan</p>
              <p className="text-4xl font-bold text-inkwell mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>$4.99</p>
              <p className="text-sm text-sepia font-sans mb-6">per month</p>
              <ul className="space-y-3 text-sm text-sepia font-sans mb-8">
                <li className="flex items-center gap-2"><span className="text-forest">&#10003;</span> Unlimited stories</li>
                <li className="flex items-center gap-2"><span className="text-forest">&#10003;</span> Unlimited scenes</li>
                <li className="flex items-center gap-2"><span className="text-forest">&#10003;</span> Unlimited PDF exports</li>
                <li className="flex items-center gap-2"><span className="text-forest">&#10003;</span> No watermarks on PDFs</li>
                <li className="flex items-center gap-2"><span className="text-forest">&#10003;</span> Premium illustration themes</li>
              </ul>
              <Link to="/upgrade">
                <Button variant="primary" size="md" className="w-full">
                  Upgrade to Family Plan
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2
          className="text-3xl font-bold text-inkwell mb-4"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Your story is waiting
        </h2>
        <p className="text-sepia font-sans mb-8 max-w-sm mx-auto">
          Start writing with your kids today. No download, no subscription required.
        </p>
        <Link to="/signup">
          <Button variant="primary" size="lg">
            Start your first story — free
          </Button>
        </Link>
      </section>
    </div>
  );
}

export default LandingPage;

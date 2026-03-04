import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Star, Zap, Download, Users } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { HeroIllustration } from "@/components/illustrations/HeroIllustration";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "PrintParty — Beautiful Printables in Seconds",
  description:
    "Generate themed bingo cards, word searches, and party printables instantly. Perfect for teachers, parents, and party planners. Free to use.",
};

const features = [
  {
    icon: Zap,
    title: "Instant Generation",
    description:
      "Type any theme and get a beautiful, print-ready bingo card or word search in seconds. No design skills needed.",
  },
  {
    icon: Star,
    title: "Themed Matching Sets",
    description:
      "Every printable matches your theme — fonts, colors, and content all work together beautifully.",
  },
  {
    icon: Download,
    title: "Print-Ready PDFs",
    description:
      "Download print-optimized PDFs or print directly from your browser. Perfect margins and resolution.",
  },
  {
    icon: Users,
    title: "Built for Teachers",
    description:
      "Save custom word lists, generate unlimited cards, and remove watermarks with Teacher Pro.",
  },
];

const themes = [
  "Unicorn", "Minecraft", "Dinosaur", "Princess", "Superhero",
  "Space", "Ocean", "Halloween", "Christmas", "Animals",
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-16 pb-24 bg-brand-ivory overflow-hidden">
          <Container>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-peach border border-brand-pink/30 mb-6">
                  <Star size={14} className="text-brand-coral fill-brand-coral" />
                  <span className="text-sm font-sans font-medium text-brand-coral">
                    Free printables for teachers &amp; parents
                  </span>
                </div>

                <h1 className="font-heading font-bold text-5xl lg:text-6xl text-brand-charcoal leading-tight mb-6">
                  Beautiful party{" "}
                  <span className="text-brand-coral">printables</span>{" "}
                  in seconds
                </h1>

                <p className="text-lg text-stone-600 font-sans leading-relaxed mb-8">
                  Generate themed bingo cards and word searches instantly. Perfect
                  for birthday parties, classrooms, and family game nights. No
                  design skills required.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/create">
                    <Button size="lg">
                      Create Free Printable
                      <ArrowRight size={18} className="ml-2" />
                    </Button>
                  </Link>
                  <Link href="/pricing">
                    <Button variant="secondary" size="lg">
                      Teacher Pro — $4.99/mo
                    </Button>
                  </Link>
                </div>

                {/* Social proof */}
                <p className="mt-6 text-sm text-stone-400 font-sans">
                  No credit card required · 5 free printables per month
                </p>
              </div>

              <div className="lg:order-last">
                <HeroIllustration />
              </div>
            </div>
          </Container>
        </section>

        {/* Theme chips section */}
        <section className="py-12 bg-white border-y border-stone-100">
          <Container>
            <p className="text-center text-sm font-sans text-stone-500 font-medium mb-4 uppercase tracking-wide">
              Popular themes
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {themes.map((theme) => (
                <Link
                  key={theme}
                  href={`/create?theme=${encodeURIComponent(theme)}`}
                  className="px-4 py-2 rounded-full bg-brand-ivory border border-stone-200 text-sm font-sans font-medium text-stone-700 hover:border-brand-coral hover:text-brand-coral transition-colors"
                >
                  {theme}
                </Link>
              ))}
            </div>
          </Container>
        </section>

        {/* Features grid */}
        <section className="py-20 bg-brand-ivory">
          <Container>
            <div className="text-center mb-14">
              <h2 className="font-heading font-bold text-3xl text-brand-charcoal mb-4">
                Everything you need to create perfect printables
              </h2>
              <p className="text-stone-600 font-sans max-w-xl mx-auto">
                From birthday bingo to spelling word searches, PrintParty makes it
                easy to create activities everyone will love.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <Card key={feature.title} hover className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-peach mb-4">
                    <feature.icon size={22} className="text-brand-coral" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-brand-charcoal mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-stone-600 font-sans leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* CTA section */}
        <section className="py-20 bg-brand-coral">
          <Container>
            <div className="text-center">
              <h2 className="font-heading font-bold text-4xl text-white mb-4">
                Ready to make your next party unforgettable?
              </h2>
              <p className="text-white/80 font-sans text-lg mb-8">
                Create your first printable in under 60 seconds. Free, no account required.
              </p>
              <Link href="/create">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-brand-coral hover:bg-brand-ivory border-0"
                >
                  Start Creating — It&apos;s Free
                  <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

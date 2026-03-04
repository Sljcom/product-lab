import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Copy, Search, Tag, Download, Zap, Shield } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';

const features = [
  { icon: <Copy size={20} />, title: 'One-Click Copy', desc: 'Copy any prompt to clipboard instantly. No scrolling, no re-typing.' },
  { icon: <Search size={20} />, title: 'Instant Search', desc: 'Cmd+K to search your entire library in milliseconds. Fuzzy-matches everything.' },
  { icon: <Tag size={20} />, title: 'Smart Tagging', desc: 'Tag by AI model (Claude, GPT-4, Midjourney) and custom categories.' },
  { icon: <Download size={20} />, title: 'Import & Export', desc: 'Import from CSV, export to JSON. Your prompts, your data, always.' },
  { icon: <Zap size={20} />, title: 'Zero Friction', desc: 'Start saving prompts immediately — no account required. 50 prompts free.' },
  { icon: <Shield size={20} />, title: 'Private by Default', desc: 'Prompts are private. Optionally share your best ones publicly.' },
];

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-pb-bg">
      <Navbar />

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-28 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-pb-violet/30 bg-pb-violet/5 px-4 py-1.5 text-sm text-pb-violet-light mb-8">
            <Zap size={14} />
            Stop losing your best AI prompts
          </div>

          <h1 className="font-heading text-5xl sm:text-6xl font-bold text-pb-heading leading-tight mb-6">
            Your personal{' '}
            <span className="text-pb-violet">prompt library</span>
          </h1>

          <p className="text-lg text-pb-muted max-w-xl mx-auto mb-10 leading-relaxed">
            Save, organize, and instantly reuse your best prompts across ChatGPT, Claude,
            Gemini, and Midjourney. Like a recipe book, but for AI.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/app">
              <Button size="lg" variant="primary">
                Start free — no account needed
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="outline">
                View pricing
              </Button>
            </Link>
          </div>

          <p className="mt-4 text-xs text-pb-muted">50 prompts free · No credit card · Works in any browser</p>
        </motion.div>

        {/* Hero screenshot / demo card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 w-full max-w-2xl"
        >
          <div className="rounded-2xl border border-pb-border bg-pb-surface p-5 shadow-2xl text-left">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-3 w-3 rounded-full bg-pb-error/60" />
              <div className="h-3 w-3 rounded-full bg-pb-warning/60" />
              <div className="h-3 w-3 rounded-full bg-pb-success/60" />
              <div className="ml-2 flex-1 rounded-md bg-pb-bg px-3 py-1 text-xs text-pb-muted">
                promptbook.io/app
              </div>
            </div>
            {/* Fake prompt cards */}
            <div className="space-y-3">
              {[
                { title: 'Blog post outline generator', model: 'ChatGPT', tags: ['writing', 'seo'] },
                { title: 'Code review prompt', model: 'Claude', tags: ['dev', 'review'] },
                { title: 'Midjourney portrait style', model: 'Midjourney', tags: ['art', 'portrait'] },
              ].map((p) => (
                <div key={p.title} className="rounded-lg border border-pb-border bg-pb-bg p-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-pb-heading truncate">{p.title}</p>
                    <div className="flex gap-1 mt-1">
                      <span className="rounded-md bg-pb-violet/10 px-1.5 py-0.5 text-xs text-pb-violet-light">{p.model}</span>
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-md bg-pb-border/60 px-1.5 py-0.5 text-xs text-pb-muted">#{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md bg-pb-border/60 px-2.5 py-1.5 text-xs text-pb-body">
                    <Copy size={11} />
                    Copy
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 border-t border-pb-border">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-heading text-3xl font-bold text-pb-heading text-center mb-3">
            Everything you need to manage your prompts
          </h2>
          <p className="text-center text-pb-muted mb-12">Built for AI power users who take their prompts seriously.</p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="rounded-xl border border-pb-border bg-pb-surface p-5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-pb-violet/10 text-pb-violet">
                  {f.icon}
                </div>
                <h3 className="font-heading font-semibold text-pb-heading mb-1">{f.title}</h3>
                <p className="text-sm text-pb-muted leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 border-t border-pb-border text-center">
        <h2 className="font-heading text-3xl font-bold text-pb-heading mb-4">
          Start building your prompt library today
        </h2>
        <p className="text-pb-muted mb-8">Free forever for up to 50 prompts. Upgrade when you need more.</p>
        <Link to="/app">
          <Button size="lg" variant="primary">Get started — it's free</Button>
        </Link>
      </section>

      <Footer />
    </div>
  );
}

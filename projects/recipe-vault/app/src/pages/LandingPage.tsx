import { Link } from 'react-router-dom';
import { ChefHat, Scale, ShoppingCart, ArrowRight, ClipboardList, CalendarDays, ListChecks, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { RecipeVaultLogo } from '@/components/icons/RecipeVaultLogo';
import { Button } from '@/components/ui/Button';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: 'easeOut' as const },
  }),
};

const features = [
  {
    icon: ChefHat,
    title: 'Save Any Recipe',
    description:
      'Add your favorite recipes with ingredients, instructions, and photos. Tag and search them instantly.',
  },
  {
    icon: Scale,
    title: 'Scale for Any Crowd',
    description:
      'Cooking for 2 or 20? Adjust servings and every ingredient scales automatically -- no math required.',
  },
  {
    icon: ShoppingCart,
    title: 'Plan & Shop Smart',
    description:
      'Drag recipes into your weekly planner and generate an organized grocery list in one tap.',
  },
] as const;

const steps = [
  {
    icon: ClipboardList,
    step: '1',
    title: 'Add your recipes',
    description: 'Type them in or paste from anywhere. Your collection, your way.',
  },
  {
    icon: CalendarDays,
    step: '2',
    title: 'Plan your week',
    description: 'Drag recipes onto each day. Breakfast, lunch, and dinner -- sorted.',
  },
  {
    icon: ListChecks,
    step: '3',
    title: 'Generate your grocery list',
    description: 'One click creates an aisle-organized shopping list from your meal plan.',
  },
] as const;

export function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Header */}
      <header className="bg-brand-surface/80 backdrop-blur-sm border-b border-brand-border sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <RecipeVaultLogo />
          <div className="flex items-center gap-3">
            <Link
              to="/auth/login"
              className="text-sm font-medium text-brand-text-secondary hover:text-brand-text transition-colors"
            >
              Sign in
            </Link>
            <Link to="/recipes">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-accent-light via-brand-accent-light/40 to-brand-bg" />
        <div className="relative max-w-4xl mx-auto px-4 pt-20 pb-24 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            <div className="flex justify-center mb-8">
              <RecipeVaultLogo showText={false} className="scale-[2] origin-center" />
            </div>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl font-serif font-bold text-brand-text leading-tight mb-6"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
          >
            Your Recipes. Beautiful.{' '}
            <br className="hidden sm:block" />
            Organized. Yours Forever.
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-brand-text-secondary max-w-2xl mx-auto mb-10"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
          >
            Save recipes, scale ingredients, plan your week, and generate a grocery list
            &mdash; all in one place. Free, forever.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={3}
          >
            <Link to="/recipes">
              <Button size="lg">
                Start Cooking
                <ArrowRight size={18} />
              </Button>
            </Link>
          </motion.div>

          <motion.p
            className="mt-5 text-sm text-brand-text-muted"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={4}
          >
            No account needed. Everything saves locally.
          </motion.p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <motion.h2
          className="text-3xl font-serif font-bold text-center text-brand-text mb-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
          custom={0}
        >
          Everything you need in the kitchen
        </motion.h2>
        <motion.p
          className="text-center text-brand-text-secondary mb-14 max-w-xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
          custom={1}
        >
          No clutter, no clunky interfaces &mdash; just the essentials, designed beautifully.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUp}
              custom={i}
            >
              <div className="bg-brand-accent-light rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-5">
                <feature.icon size={28} className="text-brand-accent" strokeWidth={1.8} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-brand-text mb-2">
                {feature.title}
              </h3>
              <p className="text-brand-text-secondary text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-brand-elevated border-y border-brand-border">
        <div className="max-w-5xl mx-auto px-4 py-20">
          <motion.h2
            className="text-3xl font-serif font-bold text-center text-brand-text mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            custom={0}
          >
            How it works
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                className="relative text-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                custom={i}
              >
                <div className="bg-brand-accent text-white rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-4 text-sm font-bold shadow-sm">
                  {step.step}
                </div>
                <div className="flex justify-center mb-3">
                  <step.icon size={24} className="text-brand-accent" strokeWidth={1.8} />
                </div>
                <h3 className="font-serif text-lg font-semibold text-brand-text mb-2">
                  {step.title}
                </h3>
                <p className="text-brand-text-secondary text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-surface border-t border-brand-border py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <RecipeVaultLogo />
          <div className="flex items-center gap-6 text-sm text-brand-text-secondary">
            <Link
              to="/privacy"
              className="inline-flex items-center gap-1.5 hover:text-brand-text transition-colors"
            >
              <Shield size={14} />
              Privacy
            </Link>
          </div>
          <p className="text-xs text-brand-text-muted">
            Your data stays on your device.
          </p>
        </div>
      </footer>
    </div>
  );
}

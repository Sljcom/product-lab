import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/Button";

export function SocialProof() {
  return (
    <section className="border-t border-border px-4 py-16 sm:py-24">
      <motion.div
        className="mx-auto max-w-2xl text-center"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-6 flex items-center justify-center gap-8 text-text-tertiary">
          <div>
            <p className="font-heading text-3xl font-bold text-text-primary">
              2,500+
            </p>
            <p className="text-sm">Drops Created</p>
          </div>
          <div className="h-8 border-l border-border" />
          <div>
            <p className="font-heading text-3xl font-bold text-text-primary">
              12,000+
            </p>
            <p className="text-sm">Links Saved</p>
          </div>
          <div className="h-8 border-l border-border" />
          <div>
            <p className="font-heading text-3xl font-bold text-text-primary">
              850+
            </p>
            <p className="text-sm">Curators</p>
          </div>
        </div>

        <h2 className="font-heading text-2xl font-bold text-text-primary sm:text-3xl">
          Ready to organize your web?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-text-secondary">
          Join curators who save, organize, and share the best of the internet.
          Free forever for personal use.
        </p>
        <div className="mt-8">
          <Link to="/signup">
            <Button size="lg">Get Started Free</Button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

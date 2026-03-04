import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { BrokenPiggy } from "@/illustrations/BrokenPiggy.tsx";

export function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[60vh] flex-col items-center justify-center text-center"
    >
      <BrokenPiggy className="mb-6 size-40" />
      <h1 className="font-heading text-3xl font-bold text-text-primary">Page Not Found</h1>
      <p className="mt-2 text-sm text-text-secondary">
        Looks like this page doesn&apos;t exist. Your money is safe though!
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-button)] bg-primary-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-700"
      >
        <ArrowLeft className="size-4" />
        Back to Dashboard
      </Link>
    </motion.div>
  );
}

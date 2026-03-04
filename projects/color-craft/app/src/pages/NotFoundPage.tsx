import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center"
    >
      <svg viewBox="0 0 160 160" className="mb-6 h-32 w-32 text-text-muted">
        <circle cx="80" cy="80" r="60" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M50 80 A30 30 0 0 1 110 80" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" />
        <path d="M80 20 L80 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M80 110 L80 140" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M20 80 L50 80" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M110 80 L140 80" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="65" cy="70" r="5" fill="currentColor" opacity="0.3" />
        <circle cx="95" cy="70" r="5" fill="currentColor" opacity="0.3" />
        <rect x="70" y="55" width="20" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      </svg>

      <h1 className="text-2xl font-bold text-text-primary">
        This palette doesn't exist
      </h1>
      <p className="mt-2 text-sm text-text-muted">
        Maybe it was archived, or maybe it never was.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Back to Home
      </Link>
    </motion.div>
  );
}

export default NotFoundPage;

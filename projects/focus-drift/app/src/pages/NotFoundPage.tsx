import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function NotFoundIllustration() {
  return (
    <svg viewBox="0 0 200 160" className="mx-auto w-48 text-text-muted dark:text-[#9CA3AF]" fill="none">
      {/* Broken headphones */}
      <path
        d="M60 80 Q60 40 100 40 Q140 40 140 80"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="48" y="76" width="20" height="30" rx="6" stroke="currentColor" strokeWidth="3" />
      <rect x="132" y="76" width="20" height="30" rx="6" stroke="currentColor" strokeWidth="3" />
      {/* Broken wire */}
      <path
        d="M100 110 L100 130 L95 135 L105 140 L95 145"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="4 3"
      />
      {/* Sound waves (fading) */}
      <circle cx="40" cy="90" r="8" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <circle cx="40" cy="90" r="16" stroke="currentColor" strokeWidth="1" opacity="0.1" />
      <circle cx="160" cy="90" r="8" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <circle cx="160" cy="90" r="16" stroke="currentColor" strokeWidth="1" opacity="0.1" />
    </svg>
  );
}

function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center px-4 py-24 text-center"
    >
      <NotFoundIllustration />
      <h1 className="mt-6 font-heading text-4xl font-bold text-text-primary dark:text-[#EDEDEF]">404</h1>
      <p className="mt-2 text-text-secondary dark:text-[#9CA3AF]">
        This page doesn&apos;t exist. The sound of silence is nice, but...
      </p>
      <Link
        to="/mix"
        className="mt-6 rounded-lg bg-primary px-6 py-2.5 font-heading font-semibold text-white transition-colors hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
      >
        Back to Mixing
      </Link>
    </motion.div>
  );
}

export default NotFoundPage;

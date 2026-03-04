import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Zap } from "lucide-react";
import { ROUTES } from "@/lib/constants.ts";

export function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center"
    >
      {/* Broken rhythm SVG illustration */}
      <svg viewBox="0 0 200 160" className="mb-8 h-32 w-auto">
        <defs>
          <linearGradient id="notFoundGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ff00e5" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {/* Broken lane lines */}
        <line x1="60" y1="20" x2="60" y2="70" stroke="#2a2a3e" strokeWidth="2" />
        <line x1="60" y1="90" x2="60" y2="140" stroke="#2a2a3e" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="100" y1="20" x2="100" y2="50" stroke="#2a2a3e" strokeWidth="2" />
        <line x1="100" y1="70" x2="100" y2="140" stroke="#2a2a3e" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="140" y1="20" x2="140" y2="60" stroke="#2a2a3e" strokeWidth="2" />
        <line x1="140" y1="80" x2="140" y2="140" stroke="#2a2a3e" strokeWidth="2" strokeDasharray="4 4" />
        {/* Scattered notes */}
        <polygon points="60,45 68,53 60,61 52,53" fill="#00f5ff" opacity="0.7" transform="rotate(15 60 53)" />
        <circle cx="105" cy="90" r="8" fill="#ff00e5" opacity="0.5" />
        <rect x="132" y="100" width="16" height="16" fill="#ff6b35" opacity="0.4" transform="rotate(-20 140 108)" />
        {/* X mark */}
        <line x1="85" y1="65" x2="115" y2="95" stroke="#ff2d55" strokeWidth="3" strokeLinecap="round" />
        <line x1="115" y1="65" x2="85" y2="95" stroke="#ff2d55" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <h1 className="font-display text-5xl font-black text-text-primary">404</h1>
      <p className="mt-2 font-heading text-xl text-text-secondary">Lost the beat?</p>
      <p className="mt-1 text-sm text-text-muted">This page doesn&apos;t exist.</p>

      <div className="mt-8 flex gap-3">
        <Link
          to={ROUTES.home}
          className="flex items-center gap-2 rounded-lg bg-surface-light px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-border"
        >
          <Home className="size-4" />
          Home
        </Link>
        <Link
          to={ROUTES.play}
          className="flex items-center gap-2 rounded-lg bg-cyan-beat px-5 py-2.5 font-heading text-sm font-bold text-void transition-transform hover:scale-105"
        >
          <Zap className="size-4" />
          Play
        </Link>
      </div>
    </motion.div>
  );
}

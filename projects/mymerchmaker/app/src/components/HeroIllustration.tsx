"use client";

import { useId } from "react";
import { motion } from "framer-motion";

interface HeroIllustrationProps {
  className?: string;
}

export function HeroIllustration({ className }: HeroIllustrationProps) {
  const uid = useId();
  const tshirtGrad = `hero-tshirt-${uid}`;
  const mugGrad = `hero-mug-${uid}`;
  const phoneGrad = `hero-phone-${uid}`;
  const designGrad = `hero-design-${uid}`;
  const shadowGrad = `hero-shadow-${uid}`;

  return (
    <div className={className} aria-hidden="true">
      {/* T-shirt — center, largest */}
      <motion.svg
        viewBox="0 0 280 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mx-auto w-full max-w-[280px]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <defs>
          <linearGradient id={tshirtGrad} x1="40" y1="40" x2="240" y2="280" gradientUnits="userSpaceOnUse">
            <stop stopColor="#eff6ff" />
            <stop offset="1" stopColor="#dbeafe" />
          </linearGradient>
          <linearGradient id={designGrad} x1="100" y1="110" x2="180" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563eb" />
            <stop offset="0.5" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#d946ef" />
          </linearGradient>
          <radialGradient id={shadowGrad} cx="140" cy="305" r="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#94a3b8" stopOpacity="0.2" />
            <stop offset="1" stopColor="#94a3b8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Shadow */}
        <ellipse cx="140" cy="305" rx="80" ry="8" fill={`url(#${shadowGrad})`} />

        {/* T-shirt body */}
        <path
          d="M60 80L100 50H180L220 80L195 110V270H85V110L60 80Z"
          fill={`url(#${tshirtGrad})`}
          stroke="#bfdbfe"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Sleeves */}
        <path
          d="M60 80L40 120L65 135L85 110"
          fill={`url(#${tshirtGrad})`}
          stroke="#bfdbfe"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M220 80L240 120L215 135L195 110"
          fill={`url(#${tshirtGrad})`}
          stroke="#bfdbfe"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Neckline */}
        <path
          d="M110 50C110 65 125 76 140 76C155 76 170 65 170 50"
          stroke="#93c5fd"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Design on t-shirt — abstract mountain/wave art */}
        <g opacity="0.9">
          {/* Mountain shape */}
          <path
            d="M105 200L130 140L155 175L180 130L195 200Z"
            fill={`url(#${designGrad})`}
            opacity="0.8"
          />
          {/* Sun circle */}
          <circle cx="170" cy="135" r="12" fill="#fbbf24" opacity="0.9" />
          {/* Ground line */}
          <path
            d="M100 200H200"
            stroke="#7c3aed"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>

        {/* Sparkle accents around the t-shirt */}
        <motion.g
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M45 60L47.5 53L50 60L47.5 67Z"
            fill="#d946ef"
            opacity="0.7"
          />
        </motion.g>
        <motion.g
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <path
            d="M235 55L237.5 48L240 55L237.5 62Z"
            fill="#2563eb"
            opacity="0.6"
          />
        </motion.g>
        <motion.g
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <circle cx="30" cy="150" r="3" fill="#d946ef" opacity="0.5" />
        </motion.g>
        <motion.g
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          <circle cx="252" cy="170" r="2.5" fill="#7c3aed" opacity="0.5" />
        </motion.g>
      </motion.svg>

      {/* Floating product badges */}
      <div className="pointer-events-none absolute inset-0">
        {/* Mug badge — left side */}
        <motion.div
          className="absolute left-0 top-[55%] -translate-x-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="rounded-xl border border-gray-200 bg-white/90 px-3 py-2 shadow-lg backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/90">
            <svg viewBox="0 0 32 32" fill="none" className="mx-auto mb-1 h-8 w-8">
              <defs>
                <linearGradient id={mugGrad} x1="6" y1="6" x2="22" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#dbeafe" />
                  <stop offset="1" stopColor="#bfdbfe" />
                </linearGradient>
              </defs>
              <rect x="6" y="6" width="16" height="20" rx="2" fill={`url(#${mugGrad})`} stroke="#93c5fd" strokeWidth="1.5" />
              <path d="M22 11H25C26.1 11 27 11.9 27 13V17C27 18.1 26.1 19 25 19H22" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              <circle cx="14" cy="16" r="3" fill="#7c3aed" opacity="0.6" />
            </svg>
            <p className="text-center text-[10px] font-semibold text-gray-600 dark:text-gray-300">Mugs</p>
          </div>
        </motion.div>

        {/* Phone case badge — right side */}
        <motion.div
          className="absolute right-0 top-[35%] translate-x-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <div className="rounded-xl border border-gray-200 bg-white/90 px-3 py-2 shadow-lg backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/90">
            <svg viewBox="0 0 32 32" fill="none" className="mx-auto mb-1 h-8 w-8">
              <defs>
                <linearGradient id={phoneGrad} x1="9" y1="4" x2="23" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#f3e8ff" />
                  <stop offset="1" stopColor="#e9d5ff" />
                </linearGradient>
              </defs>
              <rect x="9" y="4" width="14" height="24" rx="3" fill={`url(#${phoneGrad})`} stroke="#c084fc" strokeWidth="1.5" />
              <circle cx="16" cy="25" r="1.5" fill="#c084fc" opacity="0.6" />
              <rect x="12" y="8" width="8" height="12" rx="1" fill="#7c3aed" opacity="0.15" />
            </svg>
            <p className="text-center text-[10px] font-semibold text-gray-600 dark:text-gray-300">Cases</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

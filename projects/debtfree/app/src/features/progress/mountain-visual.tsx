'use client';

import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface MountainVisualProps {
  progressPercent: number; // 0-100
  totalPaid: number;
  totalRemaining: number;
  className?: string;
}

export function MountainVisual({ progressPercent, className }: MountainVisualProps) {
  const clamped = Math.min(100, Math.max(0, progressPercent));
  // Climber position on the mountain path
  // Path goes from bottom-left (0%) to peak top-center (100%)
  const pathX = 20 + (clamped / 100) * 60; // 20 to 80
  const pathY = 85 - (clamped / 100) * 70; // 85 to 15

  return (
    <div className={clsx('relative w-full overflow-hidden rounded-xl bg-gradient-to-b from-sky-100 to-sky-50 p-4', className)}>
      <svg viewBox="0 0 100 100" className="h-48 w-full sm:h-64" preserveAspectRatio="xMidYMid meet" role="img" aria-label={`Debt payoff progress: ${Math.round(clamped)}% of the way to the summit`}>
        {/* Sky gradient */}
        <defs>
          <linearGradient id="mountain-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e5e7eb" />
          </linearGradient>
        </defs>

        {/* Mountain shape */}
        <polygon
          points="0,90 25,45 50,15 75,40 100,90"
          fill="url(#mountain-fill)"
        />

        {/* Snow cap */}
        <polygon
          points="42,25 50,15 58,25 52,23 48,24"
          fill="url(#snow)"
        />

        {/* Trail dashes */}
        <path
          d="M 20,85 Q 35,65 40,50 Q 45,35 50,15"
          stroke="#ffffff"
          strokeWidth="0.5"
          strokeDasharray="2 2"
          fill="none"
          opacity="0.5"
        />

        {/* Flag at peak */}
        <g transform="translate(48, 10)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#DC2626" strokeWidth="0.5" />
          <polygon points="0,0 5,1.5 0,3" fill="#DC2626" />
        </g>

        {/* Climber dot */}
        <motion.circle
          cx={pathX}
          cy={pathY}
          r="2.5"
          fill="#F59E0B"
          stroke="#ffffff"
          strokeWidth="1"
          initial={{ cx: 20, cy: 85 }}
          animate={{ cx: pathX, cy: pathY }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />

        {/* Ground */}
        <rect x="0" y="90" width="100" height="10" fill="#059669" opacity="0.3" />
      </svg>

      <div className="mt-2 text-center">
        <p className="text-2xl font-bold text-emerald-700">{Math.round(clamped)}%</p>
        <p className="text-sm text-gray-500">of the way to the summit</p>
      </div>
    </div>
  );
}

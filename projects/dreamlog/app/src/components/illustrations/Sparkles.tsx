import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

interface SparklesProps {
  children: ReactNode;
  className?: string;
  /** Number of sparkle elements to render (default 6) */
  count?: number;
  /** Whether the sparkle animation is active (default true) */
  active?: boolean;
}

interface SparkleConfig {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

function generateSparkles(count: number): SparkleConfig[] {
  const colors = ["#A78BFA", "#5EEAD4", "#7C3AED", "#14B8A6", "#C4B5FD"];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: `${10 + (i * 67 + 23) % 80}%`,
    left: `${5 + (i * 43 + 17) % 90}%`,
    size: 10 + (i % 3) * 4,
    delay: i * 0.4,
    duration: 1.8 + (i % 3) * 0.6,
    color: colors[i % colors.length] ?? "#A78BFA",
  }));
}

function SparkleShape({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2L14 9L21 12L14 15L12 22L10 15L3 12L10 9L12 2Z"
        fill={color}
      />
    </svg>
  );
}

export function Sparkles({
  children,
  className,
  count = 6,
  active = true,
}: SparklesProps) {
  const sparkles = generateSparkles(count);

  return (
    <div className={cn("relative inline-block", className)}>
      {active &&
        sparkles.map((sparkle) => (
          <motion.span
            key={sparkle.id}
            className="pointer-events-none absolute z-10"
            style={{
              top: sparkle.top,
              left: sparkle.left,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1, 0.6, 1, 0],
              opacity: [0, 1, 0.7, 1, 0],
            }}
            transition={{
              duration: sparkle.duration,
              delay: sparkle.delay,
              repeat: Infinity,
              repeatDelay: sparkle.duration * 0.5,
              ease: "easeInOut",
            }}
          >
            <SparkleShape size={sparkle.size} color={sparkle.color} />
          </motion.span>
        ))}
      <div className="relative z-0">{children}</div>
    </div>
  );
}

import { cn } from "@/lib/utils/cn";

interface RadarSweepProps {
  className?: string;
  animate?: boolean;
}

function RadarSweep({ className, animate = true }: RadarSweepProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={cn("h-40 w-40", className)}
      aria-hidden="true"
    >
      {/* Background circles */}
      <circle
        cx="100"
        cy="100"
        r="90"
        stroke="#374151"
        strokeWidth="1"
        opacity="0.5"
      />
      <circle
        cx="100"
        cy="100"
        r="65"
        stroke="#374151"
        strokeWidth="1"
        opacity="0.4"
      />
      <circle
        cx="100"
        cy="100"
        r="40"
        stroke="#374151"
        strokeWidth="1"
        opacity="0.3"
      />
      {/* Cross hairs */}
      <line
        x1="100"
        y1="10"
        x2="100"
        y2="190"
        stroke="#374151"
        strokeWidth="0.5"
        opacity="0.3"
      />
      <line
        x1="10"
        y1="100"
        x2="190"
        y2="100"
        stroke="#374151"
        strokeWidth="0.5"
        opacity="0.3"
      />
      {/* Sweep beam */}
      <g
        className={cn(animate && "animate-radar-sweep")}
        style={{ transformOrigin: "100px 100px" }}
      >
        <defs>
          <linearGradient
            id="sweepGrad"
            x1="100"
            y1="100"
            x2="100"
            y2="10"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <path
          d="M100 100 L100 10 A90 90 0 0 1 163.6 36.4 Z"
          fill="url(#sweepGrad)"
        />
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="10"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      {/* Blips */}
      <circle cx="130" cy="60" r="3" fill="#10B981" opacity="0.8" />
      <circle cx="65" cy="75" r="3" fill="#F59E0B" opacity="0.8" />
      <circle cx="140" cy="120" r="3" fill="#EF4444" opacity="0.8" />
      <circle cx="80" cy="140" r="3" fill="#06B6D4" opacity="0.8" />
      {/* Center dot */}
      <circle cx="100" cy="100" r="4" fill="#2563EB" />
      <circle cx="100" cy="100" r="2" fill="#3B82F6" />
    </svg>
  );
}

export default RadarSweep;

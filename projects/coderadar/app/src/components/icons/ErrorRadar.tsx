import { cn } from "@/lib/utils/cn";

interface ErrorRadarProps {
  className?: string;
  variant?: "404" | "500" | "rate-limited";
}

function ErrorRadar({ className, variant = "500" }: ErrorRadarProps) {
  const messages = {
    "404": {
      title: "This page got lost in the signal",
      subtitle: "The page you're looking for doesn't exist.",
    },
    "500": {
      title: "Something went wrong on our end",
      subtitle: "We're working on it. Try again in a moment.",
    },
    "rate-limited": {
      title: "Whoa, too fast!",
      subtitle: "Give us a moment. Try again shortly.",
    },
  };

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="h-40 w-40"
        aria-hidden="true"
      >
        {/* Broken radar dish */}
        <path
          d="M60 90 Q100 40 140 90"
          stroke="#374151"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        {/* Crack in dish */}
        <path
          d="M95 65 L105 80 L98 90"
          stroke="#EF4444"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        {/* Stand */}
        <rect x="96" y="90" width="8" height="50" rx="2" fill="#374151" />
        {/* Base */}
        <ellipse cx="100" cy="145" rx="40" ry="6" fill="#1F2937" />
        {/* Error sparks */}
        <path
          d="M130 55 L138 48 L135 60"
          stroke="#EF4444"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M65 60 L58 52 L62 65"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        <circle cx="150" cy="70" r="2" fill="#EF4444" opacity="0.5" />
        <circle cx="50" cy="75" r="1.5" fill="#F97316" opacity="0.4" />
        {/* X eyes */}
        <path
          d="M88 78 L92 82 M92 78 L88 82"
          stroke="#EF4444"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M108 78 L112 82 M112 78 L108 82"
          stroke="#EF4444"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="text-center">
        <p className="text-base font-medium text-text-primary">
          {messages[variant].title}
        </p>
        <p className="mt-1 text-sm text-text-muted">
          {messages[variant].subtitle}
        </p>
      </div>
    </div>
  );
}

export default ErrorRadar;

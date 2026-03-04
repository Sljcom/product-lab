import { cn } from "@/lib/utils/cn";

interface NightSkyProps {
  className?: string;
}

export function NightSky({ className }: NightSkyProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={cn("h-48 w-48", className)}
      aria-hidden="true"
    >
      {/* Background with lavender-to-teal gradient */}
      <circle cx="100" cy="100" r="95" fill="url(#nightsky-bg)" opacity="0.25" />

      {/* Abstract blob shapes */}
      <ellipse cx="65" cy="140" rx="45" ry="18" fill="url(#nightsky-blob)" opacity="0.12" />
      <ellipse cx="140" cy="150" rx="35" ry="14" fill="url(#nightsky-blob)" opacity="0.08" />
      <ellipse cx="100" cy="165" rx="60" ry="12" fill="url(#nightsky-blob)" opacity="0.1" />

      {/* Crescent moon */}
      <circle cx="130" cy="55" r="28" fill="url(#nightsky-moon)" opacity="0.9" />
      <circle cx="142" cy="45" r="22" fill="#0F172A" />

      {/* Scattered stars as small circles */}
      <circle cx="40" cy="35" r="2" fill="#A78BFA" opacity="0.8">
        <animate attributeName="opacity" values="0.8;0.2;0.8" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="75" cy="50" r="1.5" fill="#5EEAD4" opacity="0.6">
        <animate attributeName="opacity" values="0.6;0.15;0.6" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="55" cy="75" r="1" fill="#A78BFA" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.1;0.5" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="170" cy="80" r="1.8" fill="#A78BFA" opacity="0.7">
        <animate attributeName="opacity" values="0.7;0.2;0.7" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="30" cy="110" r="1.2" fill="#5EEAD4" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.15;0.5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="160" cy="40" r="1" fill="#5EEAD4" opacity="0.4">
        <animate attributeName="opacity" values="0.4;0.1;0.4" dur="4.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="95" cy="30" r="1.5" fill="#A78BFA" opacity="0.6">
        <animate attributeName="opacity" values="0.6;0.2;0.6" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="50" cy="55" r="0.8" fill="#A78BFA" opacity="0.3">
        <animate attributeName="opacity" values="0.3;0.1;0.3" dur="5s" repeatCount="indefinite" />
      </circle>
      <circle cx="145" cy="110" r="1.3" fill="#5EEAD4" opacity="0.45">
        <animate attributeName="opacity" values="0.45;0.1;0.45" dur="2.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="110" cy="90" r="0.9" fill="#A78BFA" opacity="0.35">
        <animate attributeName="opacity" values="0.35;0.1;0.35" dur="3.2s" repeatCount="indefinite" />
      </circle>

      <defs>
        <radialGradient id="nightsky-bg" cx="0.4" cy="0.3" r="0.7">
          <stop stopColor="#7C3AED" stopOpacity="0.4" />
          <stop offset="0.6" stopColor="#14B8A6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="nightsky-moon" x1="102" y1="27" x2="158" y2="83">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="nightsky-blob" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#A78BFA" stopOpacity="0.5" />
          <stop offset="1" stopColor="#14B8A6" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

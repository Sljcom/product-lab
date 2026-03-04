import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Flame } from "lucide-react";

export function NotFound() {
  return (
    <motion.div
      className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <BrokenAnvilIllustration />
      <h1 className="mt-6 font-heading text-3xl font-bold text-parchment">
        This Anvil Has Seen Better Days
      </h1>
      <p className="mt-2 text-smoke">
        The page you&apos;re looking for doesn&apos;t exist — or was melted down.
      </p>
      <Link to="/" className="mt-6">
        <Button className="gap-2">
          <Flame className="size-4" />
          Back to the Forge
        </Button>
      </Link>
    </motion.div>
  );
}

function BrokenAnvilIllustration() {
  return (
    <svg viewBox="0 0 200 150" className="w-48" fill="none">
      {/* Broken anvil left half */}
      <path
        d="M40 80 L85 80 L88 75 L75 65 L55 65 L35 72 Z"
        fill="#3D3D56"
      />
      <path
        d="M50 80 L50 95 L75 95 L80 80 Z"
        fill="#2D2D42"
      />

      {/* Broken anvil right half (tilted) */}
      <g transform="rotate(12, 130, 80)">
        <path
          d="M105 80 L155 80 L165 90 L150 98 L110 98 L100 90 Z"
          fill="#3D3D56"
        />
        <path
          d="M108 80 L152 80 L148 73 L112 73 Z"
          fill="#4D4D6A"
        />
      </g>

      {/* Crack line */}
      <path
        d="M92 65 L95 78 L90 85 L93 98"
        stroke="#12121E"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Scattered metal fragments */}
      <rect x="70" y="108" width="8" height="4" rx="1" fill="#4D4D6A" transform="rotate(-20, 74, 110)" />
      <rect x="120" y="112" width="6" height="3" rx="1" fill="#3D3D56" transform="rotate(15, 123, 114)" />
      <rect x="95" y="115" width="5" height="3" rx="1" fill="#4D4D6A" transform="rotate(-8, 97, 116)" />
      <circle cx="85" cy="118" r="2" fill="#8B8FA3" opacity="0.5" />
      <circle cx="110" cy="120" r="1.5" fill="#8B8FA3" opacity="0.4" />

      {/* Fading ember above */}
      <circle cx="100" cy="50" r="2" fill="#E8742A" opacity="0.4">
        <animate attributeName="cy" values="50;35;50" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0;0.4" dur="3s" repeatCount="indefinite" />
      </circle>

      {/* 404 text */}
      <text
        x="100"
        y="42"
        textAnchor="middle"
        className="font-heading"
        fontSize="28"
        fontWeight="bold"
        fill="#3D3D56"
        fontFamily="serif"
      >
        404
      </text>
    </svg>
  );
}

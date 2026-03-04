import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

interface MatchmakingOverlayProps {
  onCancel: () => void;
}

export function MatchmakingOverlay({ onCancel }: MatchmakingOverlayProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 p-8">
      {/* Pixel characters running toward each other */}
      <div className="relative w-48 h-24">
        <motion.div
          className="absolute left-0 top-1/2 -translate-y-1/2"
          animate={{ x: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
        >
          <svg width="24" height="32" viewBox="0 0 8 10" style={{ imageRendering: "pixelated" }}>
            <rect x="2" y="0" width="4" height="4" fill="#00E5FF" />
            <rect x="2" y="4" width="4" height="4" fill="#00C8E0" />
            <rect x="1" y="5" width="1" height="3" fill="#00C8E0" />
            <rect x="6" y="5" width="1" height="3" fill="#00C8E0" />
            <rect x="2" y="8" width="2" height="2" fill="#555566" />
            <rect x="4" y="8" width="2" height="2" fill="#555566" />
          </svg>
        </motion.div>

        {/* Pulsing dots in the middle */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-dim"
              animate={{ scale: [0.6, 1, 0.6], opacity: [0.3, 1, 0.3] }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        <motion.div
          className="absolute right-0 top-1/2 -translate-y-1/2 scale-x-[-1]"
          animate={{ x: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
        >
          <svg width="24" height="32" viewBox="0 0 8 10" style={{ imageRendering: "pixelated" }}>
            <rect x="2" y="0" width="4" height="4" fill="#FF2D7B" />
            <rect x="2" y="4" width="4" height="4" fill="#E0266B" />
            <rect x="1" y="5" width="1" height="3" fill="#E0266B" />
            <rect x="6" y="5" width="1" height="3" fill="#E0266B" />
            <rect x="2" y="8" width="2" height="2" fill="#555566" />
            <rect x="4" y="8" width="2" height="2" fill="#555566" />
          </svg>
        </motion.div>
      </div>

      <div className="text-center">
        <p className="font-pixel text-sm text-white mb-2">FINDING OPPONENT</p>
        <p className="text-ash text-sm font-sans">
          Searching for a worthy challenger...
        </p>
        <p className="text-fog text-xs font-sans mt-1">
          Will match you with an AI if no one is found in 10 seconds
        </p>
      </div>

      <Button variant="ghost" size="sm" onClick={onCancel}>
        Cancel
      </Button>
    </div>
  );
}

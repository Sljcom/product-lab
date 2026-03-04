import { motion } from "framer-motion";
import { SOUNDS } from "./SOUNDS";
import SoundCard from "./SoundCard";

interface SoundGridProps {
  onUpgradeRequired: () => void;
}

const CATEGORIES = [
  { id: "nature", label: "Nature" },
  { id: "urban", label: "Urban" },
  { id: "noise", label: "Noise" },
  { id: "lofi", label: "Lo-fi" },
] as const;

function SoundGrid({ onUpgradeRequired }: SoundGridProps) {
  return (
    <div className="space-y-8">
      {CATEGORIES.map((cat) => {
        const sounds = SOUNDS.filter((s) => s.category === cat.id);
        return (
          <div key={cat.id}>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
              {cat.label}
            </h3>
            <motion.div
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.04 } },
              }}
            >
              {sounds.map((sound) => (
                <motion.div
                  key={sound.id}
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <SoundCard
                    sound={sound}
                    onUpgradeRequired={onUpgradeRequired}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

export default SoundGrid;

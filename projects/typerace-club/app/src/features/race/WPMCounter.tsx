import { useRaceStore } from '@/stores/raceStore';
import { motion } from 'framer-motion';

interface WPMCounterProps {
  final?: boolean;
}

export function WPMCounter({ final = false }: WPMCounterProps) {
  const { liveWPM, finalWPM } = useRaceStore();
  const wpm = final ? finalWPM : liveWPM;

  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={wpm}
        initial={final ? { scale: 0.5, opacity: 0 } : undefined}
        animate={final ? { scale: 1, opacity: 1 } : undefined}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="font-heading font-bold text-race-gold tabular-nums leading-none"
        style={{ fontSize: '72px' }}
      >
        {wpm}
      </motion.div>
      <span className="text-xs font-heading font-medium text-fog uppercase tracking-widest mt-1">
        WPM
      </span>
    </div>
  );
}

import { useRaceStore } from '@/stores/raceStore';

export function RaceText() {
  const { text, charStates, status } = useRaceStore();

  if (!text) return null;

  return (
    <div className="bg-slate-deep border border-mist rounded-card px-8 py-7 font-race text-xl leading-relaxed select-none">
      {text.split('').map((char, i) => {
        const state = charStates[i];
        let className = 'transition-colors duration-75 ';

        if (state === 'correct') className += 'text-cloud';
        else if (state === 'incorrect') className += 'text-ember bg-ember/20 rounded-sm';
        else if (state === 'current' && status === 'active') className += 'text-cloud border-b-2 border-race-gold cursor-blink';
        else className += 'text-fog';

        return (
          <span key={i} className={className}>
            {char}
          </span>
        );
      })}
    </div>
  );
}

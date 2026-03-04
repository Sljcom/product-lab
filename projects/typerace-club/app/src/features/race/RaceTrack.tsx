import { useRaceStore } from '@/stores/raceStore';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useUserStore } from '@/stores/userStore';

export function RaceTrack() {
  const { racers, charIndex, text, liveWPM } = useRaceStore();
  const { username } = useUserStore();

  const myProgress = text.length > 0 ? Math.round((charIndex / text.length) * 100) : 0;

  return (
    <div className="space-y-2">
      {/* Self */}
      <ProgressBar
        progress={myProgress}
        label={username ?? 'You'}
        wpm={liveWPM}
        color="#F5C842"
      />
      {/* Other racers */}
      {racers
        .filter((r) => r.userId !== 'self')
        .map((racer) => (
          <ProgressBar
            key={racer.userId}
            progress={racer.progress}
            label={racer.isBot ? `Bot (${racer.wpm} wpm)` : racer.username}
            wpm={racer.wpm}
            color={racer.isBot ? '#2A2E42' : '#22D3EE'}
          />
        ))}
    </div>
  );
}

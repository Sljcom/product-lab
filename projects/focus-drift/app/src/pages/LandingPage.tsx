import { useMemo, useState, useCallback, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import clsx from "clsx";
import { CATEGORY_DOT, CATEGORY_TEXT, CATEGORY_BG_LIGHT, CATEGORY_BORDER_LEFT, CATEGORY_EQ_BAR } from "@/lib/categoryColors";
import {
  Headphones,
  Timer,
  Sliders,
  Shield,
  Moon,
  Wifi,
  Sun,
  Coffee,
  Sunset,
  CloudMoon,
  Play,
  Volume2,
  ArrowRight,
} from "lucide-react";
import { SOUND_CATALOG } from "@/lib/sounds";
import { SOUND_ICON_MAP } from "@/components/illustrations/SoundIcons";
import { getGeneratedBuffer } from "@/lib/audio";
import type { SoundState, BinauralConfig, SoundCategory } from "@/types";

const RAIN_DROPS = [
  { x: 35, delay: 0, duration: 1.8, length: 12 },
  { x: 75, delay: 0.3, duration: 2.1, length: 10 },
  { x: 120, delay: 0.7, duration: 1.6, length: 14 },
  { x: 155, delay: 1.1, duration: 2.0, length: 9 },
  { x: 195, delay: 0.5, duration: 1.9, length: 11 },
  { x: 240, delay: 1.4, duration: 1.7, length: 13 },
  { x: 280, delay: 0.2, duration: 2.2, length: 10 },
  { x: 315, delay: 0.9, duration: 1.8, length: 12 },
  { x: 350, delay: 1.6, duration: 2.0, length: 8 },
  { x: 380, delay: 0.4, duration: 1.5, length: 11 },
  { x: 55, delay: 1.2, duration: 1.9, length: 10 },
  { x: 170, delay: 0.8, duration: 2.1, length: 13 },
];

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 400 200"
      className="mx-auto w-full max-w-md"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wave-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="[stop-color:var(--color-primary)]" stopOpacity="0.6" />
          <stop offset="100%" className="[stop-color:var(--color-primary)]" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wave-grad-2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="[stop-color:var(--color-accent)]" stopOpacity="0.25" />
          <stop offset="100%" className="[stop-color:var(--color-accent)]" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Second mountain layer (behind) — subtle parallax feel */}
      <path
        d="M0 170 Q60 110 120 140 Q180 90 240 125 Q300 80 360 115 L400 130 L400 200 L0 200Z"
        fill="url(#wave-grad-2)"
        className="animate-hero-wave-2"
      />

      {/* Main mountain from waveforms */}
      <path
        d="M0 160 Q50 80 100 120 Q150 60 200 100 Q250 40 300 90 Q350 70 400 110 L400 200 L0 200Z"
        fill="url(#wave-grad)"
      />
      <path
        d="M0 160 Q50 80 100 120 Q150 60 200 100 Q250 40 300 90 Q350 70 400 110"
        stroke="currentColor"
        strokeWidth="2"
        className="text-primary dark:text-[#2DD4A8] animate-hero-wave"
        strokeDasharray="800"
        strokeDashoffset="800"
      />

      {/* Animated rain drops — falling continuously */}
      {RAIN_DROPS.map((drop, i) => (
        <line
          key={i}
          x1={drop.x}
          y1={0}
          x2={drop.x}
          y2={drop.length}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-cat-nature dark:text-[#5DDBA8] animate-hero-rain"
          style={{
            animationDelay: `${drop.delay}s`,
            animationDuration: `${drop.duration}s`,
            opacity: 0,
          }}
        />
      ))}

      {/* Pulsing sound wave circles */}
      <circle
        cx="200"
        cy="75"
        r="8"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-accent dark:text-[#A89FD4] animate-hero-pulse-1"
        fill="none"
      />
      <circle
        cx="200"
        cy="75"
        r="8"
        stroke="currentColor"
        strokeWidth="1.2"
        className="text-accent dark:text-[#A89FD4] animate-hero-pulse-2"
        fill="none"
      />
      <circle
        cx="200"
        cy="75"
        r="8"
        stroke="currentColor"
        strokeWidth="1"
        className="text-accent dark:text-[#A89FD4] animate-hero-pulse-3"
        fill="none"
      />

      {/* Central dot — sound source */}
      <circle
        cx="200"
        cy="75"
        r="3"
        className="fill-accent dark:fill-[#A89FD4] animate-hero-glow"
      />
    </svg>
  );
}

interface TimeSuggestion {
  greeting: string;
  scene: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  query: string;
}

function getTimeSuggestion(): TimeSuggestion {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return {
      greeting: "Good morning",
      scene: "Forest Morning",
      description: "Start your day with birds, a gentle creek, and fresh forest air.",
      icon: Sun,
      query: "?scene=forest-morning",
    };
  }
  if (hour >= 12 && hour < 17) {
    return {
      greeting: "Good afternoon",
      scene: "Coffee & Code",
      description: "Stay in the zone with cafe ambience and soft keyboard clicks.",
      icon: Coffee,
      query: "?scene=coffee-coding",
    };
  }
  if (hour >= 17 && hour < 21) {
    return {
      greeting: "Good evening",
      scene: "Rainy Cafe",
      description: "Wind down with rain on the window and soft piano in a cozy cafe.",
      icon: Sunset,
      query: "?scene=rainy-cafe",
    };
  }
  return {
    greeting: "Good night",
    scene: "Ocean Night",
    description: "Drift off with ocean waves, ambient pads, and delta binaural beats.",
    icon: CloudMoon,
    query: "?scene=ocean-night",
  };
}

const FEATURES = [
  { icon: Sliders, title: "Layer 20+ Sounds", desc: "Mix rain, cafe, lo-fi beats, and more simultaneously" },
  { icon: Headphones, title: "Binaural Beats", desc: "Alpha, Beta, Theta, Delta frequency presets for focus or sleep" },
  { icon: Timer, title: "Pomodoro Timer", desc: "Built-in focus timer with work/break cycles" },
  { icon: Moon, title: "Dark Mode", desc: "Easy on the eyes during late-night focus sessions" },
  { icon: Shield, title: "100% Private", desc: "Zero data collection. Everything stays in your browser" },
  { icon: Wifi, title: "Works Offline", desc: "Install as a PWA for offline sound mixing" },
];


// 5 representative sounds for the interactive demo — one from each category
const DEMO_SOUNDS = [
  { id: "rain", name: "Rain", category: "nature" as SoundCategory },
  { id: "cafe", name: "Cafe", category: "urban" as SoundCategory },
  { id: "fireplace", name: "Fireplace", category: "ambient" as SoundCategory },
  { id: "lofi-beats", name: "Lo-fi Beats", category: "music" as SoundCategory },
  { id: "brown-noise", name: "Brown Noise", category: "focus" as SoundCategory },
];

interface DemoAudioNode {
  source: AudioBufferSourceNode;
  gain: GainNode;
}

function SoundDemo() {
  const [activeSounds, setActiveSounds] = useState<Set<string>>(new Set());
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const nodesRef = useRef<Map<string, DemoAudioNode>>(new Map());
  const buffersRef = useRef<Map<string, AudioBuffer>>(new Map());

  const getContext = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
      masterGainRef.current = ctxRef.current.createGain();
      masterGainRef.current.gain.value = 0.4; // Quieter for demo
      masterGainRef.current.connect(ctxRef.current.destination);
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const toggleDemoSound = useCallback(
    (soundId: string) => {
      const isActive = activeSounds.has(soundId);

      if (isActive) {
        // Stop sound with fade-out
        const node = nodesRef.current.get(soundId);
        if (node) {
          const ctx = ctxRef.current;
          if (ctx) {
            node.gain.gain.cancelScheduledValues(ctx.currentTime);
            node.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
            setTimeout(() => {
              try {
                node.source.stop();
                node.source.disconnect();
                node.gain.disconnect();
              } catch {
                // Already stopped
              }
              nodesRef.current.delete(soundId);
            }, 200);
          }
        }
        setActiveSounds((prev) => {
          const next = new Set(prev);
          next.delete(soundId);
          return next;
        });
      } else {
        // Start sound with fade-in
        const ctx = getContext();
        const master = masterGainRef.current;
        if (!master) return;

        let buffer = buffersRef.current.get(soundId);
        if (!buffer) {
          const generated = getGeneratedBuffer(ctx, soundId);
          if (!generated) return;
          buffer = generated;
          buffersRef.current.set(soundId, buffer);
        }

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.2);

        source.connect(gain);
        gain.connect(master);
        source.start(0);

        nodesRef.current.set(soundId, { source, gain });
        setActiveSounds((prev) => new Set(prev).add(soundId));
      }
    },
    [activeSounds, getContext]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      for (const [, node] of nodesRef.current) {
        try {
          node.source.stop();
          node.source.disconnect();
          node.gain.disconnect();
        } catch {
          // Already stopped
        }
      }
      nodesRef.current.clear();
      ctxRef.current?.close();
    };
  }, []);

  const activeCount = activeSounds.size;

  return (
    <section className="px-4 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl"
      >
        <div className="mb-4 flex items-center justify-center gap-2">
          <Volume2 className="size-4 text-primary dark:text-[#2DD4A8]" />
          <h2 className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
            Try it now — tap to preview
          </h2>
        </div>

        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          {DEMO_SOUNDS.map((sound, i) => {
            const isActive = activeSounds.has(sound.id);
            const IconComponent = SOUND_ICON_MAP[sound.id];

            return (
              <motion.button
                key={sound.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i, duration: 0.3 }}
                onClick={() => toggleDemoSound(sound.id)}
                className={clsx(
                  "group relative flex flex-col items-center gap-1.5 rounded-xl border-l-[3px] p-3 transition-all duration-200 sm:gap-2 sm:p-4",
                  CATEGORY_BORDER_LEFT[sound.category],
                  isActive
                    ? clsx(
                        CATEGORY_BG_LIGHT[sound.category],
                        "shadow-md dark:shadow-lg dark:shadow-black/20",
                        "border border-border dark:border-[#2E2E36]"
                      )
                    : "border border-border bg-surface hover:bg-surface-hover dark:border-[#2E2E36] dark:bg-[#1E1E24] dark:hover:bg-[#28282F]"
                )}
                aria-label={`${isActive ? "Stop" : "Play"} ${sound.name}`}
                aria-pressed={isActive}
              >
                <div className={clsx("transition-colors", CATEGORY_TEXT[sound.category])}>
                  {IconComponent ? <IconComponent className="size-6 sm:size-7" /> : null}
                </div>
                <span
                  className={clsx(
                    "font-heading text-[10px] font-semibold leading-tight transition-colors sm:text-xs",
                    isActive
                      ? "text-text-primary dark:text-[#EDEDEF]"
                      : "text-text-secondary dark:text-[#9CA3AF]"
                  )}
                >
                  {sound.name}
                </span>
                {isActive && (
                  <div className="absolute right-1.5 top-1.5 flex h-3 items-end gap-px" aria-hidden="true">
                    <div className={clsx("w-[2px] rounded-full animate-eq-bar-1", CATEGORY_EQ_BAR[sound.category])} />
                    <div className={clsx("w-[2px] rounded-full animate-eq-bar-2", CATEGORY_EQ_BAR[sound.category])} />
                    <div className={clsx("w-[2px] rounded-full animate-eq-bar-3", CATEGORY_EQ_BAR[sound.category])} />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {activeCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 text-center"
          >
            <Link
              to="/mix"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-hover dark:text-[#2DD4A8] dark:hover:text-[#25B890]"
            >
              Open full mixer with 21 sounds
              <ArrowRight className="size-3.5" />
            </Link>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

interface LastMixInfo {
  soundNames: { name: string; category: SoundCategory }[];
  hasBinaural: boolean;
  binauralPreset: string;
}

function getLastMixInfo(): LastMixInfo | null {
  try {
    const stored = localStorage.getItem("focusdrift-last-mix");
    if (!stored) return null;
    const parsed = JSON.parse(stored) as {
      sounds: Record<string, SoundState>;
      masterVolume: number;
      binaural: BinauralConfig;
    };

    const activeSounds = Object.entries(parsed.sounds)
      .filter(([, s]) => s.active)
      .map(([id]) => {
        const sound = SOUND_CATALOG.find((s) => s.id === id);
        return sound
          ? { name: sound.name, category: sound.category }
          : null;
      })
      .filter((s): s is { name: string; category: SoundCategory } => s !== null);

    if (activeSounds.length === 0 && !parsed.binaural.active) return null;

    return {
      soundNames: activeSounds,
      hasBinaural: parsed.binaural.active,
      binauralPreset:
        parsed.binaural.preset.charAt(0).toUpperCase() +
        parsed.binaural.preset.slice(1),
    };
  } catch {
    return null;
  }
}

function LandingPage() {
  const suggestion = useMemo(() => getTimeSuggestion(), []);
  const lastMix = useMemo(() => getLastMixInfo(), []);

  return (
    <div>
      {/* Hero */}
      <section className="px-4 pb-16 pt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-heading text-4xl font-bold leading-tight text-text-primary dark:text-[#EDEDEF] md:text-5xl">
            Mix Your Perfect <span className="text-primary dark:text-[#2DD4A8]">Focus</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-lg text-text-secondary dark:text-[#9CA3AF]">
            Layer rain, cafe chatter, binaural beats, and more — free, private, beautiful.
          </p>

          <div className="mt-8 flex justify-center gap-3">
            <Link
              to="/mix"
              className="rounded-lg bg-primary px-6 py-3 font-heading font-semibold text-white shadow-md transition-all hover:bg-primary-hover hover:shadow-lg dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
            >
              Start Mixing
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12"
        >
          <HeroIllustration />
        </motion.div>
      </section>

      {/* Continue last mix — returning users only */}
      {lastMix && (
        <section className="px-4 pb-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mx-auto max-w-lg"
          >
            <Link
              to="/mix"
              className="group flex items-center gap-4 rounded-2xl border border-accent/15 bg-accent/5 p-5 transition-all hover:border-accent/30 hover:bg-accent/8 hover:shadow-md dark:border-[#A89FD4]/15 dark:bg-[#A89FD4]/5 dark:hover:border-[#A89FD4]/30 dark:hover:bg-[#A89FD4]/8"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 transition-colors group-hover:bg-accent/15 dark:bg-[#A89FD4]/10 dark:group-hover:bg-[#A89FD4]/15">
                <Play className="ml-0.5 size-6 text-accent dark:text-[#A89FD4]" />
              </div>
              <div className="min-w-0 flex-1 text-left">
                <p className="text-xs font-medium text-accent dark:text-[#A89FD4]">
                  Welcome back
                </p>
                <p className="mt-0.5 font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
                  Continue your last mix
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {lastMix.soundNames.slice(0, 4).map((s) => (
                    <span
                      key={s.name}
                      className="flex items-center gap-1 text-[11px] text-text-secondary dark:text-[#9CA3AF]"
                    >
                      <span
                        className={`inline-block size-1.5 rounded-full ${CATEGORY_DOT[s.category]}`}
                      />
                      {s.name}
                    </span>
                  ))}
                  {lastMix.soundNames.length > 4 && (
                    <span className="text-[11px] text-text-muted dark:text-[#9CA3AF]">
                      +{lastMix.soundNames.length - 4} more
                    </span>
                  )}
                  {lastMix.hasBinaural && (
                    <span className="flex items-center gap-1 text-[11px] text-accent dark:text-[#A89FD4]">
                      <Headphones className="size-2.5" />
                      {lastMix.binauralPreset}
                    </span>
                  )}
                </div>
              </div>
              <svg
                className="size-5 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 dark:text-[#9CA3AF]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </section>
      )}

      {/* Time-of-day scene suggestion */}
      <section className="px-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mx-auto max-w-lg"
        >
          <Link
            to={`/mix${suggestion.query}`}
            className="group flex items-center gap-4 rounded-2xl border border-primary/15 bg-primary/5 p-5 transition-all hover:border-primary/30 hover:bg-primary/8 hover:shadow-md dark:border-[#2DD4A8]/15 dark:bg-[#2DD4A8]/5 dark:hover:border-[#2DD4A8]/30 dark:hover:bg-[#2DD4A8]/8"
          >
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/15 dark:bg-[#2DD4A8]/10 dark:group-hover:bg-[#2DD4A8]/15">
              <suggestion.icon className="size-6 text-primary dark:text-[#2DD4A8]" />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <p className="text-xs font-medium text-primary dark:text-[#2DD4A8]">
                {suggestion.greeting}
              </p>
              <p className="mt-0.5 font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
                Try &ldquo;{suggestion.scene}&rdquo;
              </p>
              <p className="mt-0.5 text-xs text-text-secondary dark:text-[#9CA3AF]">
                {suggestion.description}
              </p>
            </div>
            <svg
              className="size-5 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 dark:text-[#9CA3AF]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </section>

      {/* Interactive sound demo */}
      <SoundDemo />

      {/* Features */}
      <section className="border-t border-border bg-surface px-4 py-16 dark:border-[#2E2E36] dark:bg-[#1E1E24]">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center font-heading text-2xl font-bold text-text-primary dark:text-[#EDEDEF]">
            Everything you need to focus
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: 0.08 * i, duration: 0.4 }}
                className="rounded-xl border border-border p-6 dark:border-[#2E2E36]"
              >
                <feature.icon className="mb-3 size-6 text-primary dark:text-[#2DD4A8]" />
                <h3 className="font-heading text-base font-semibold text-text-primary dark:text-[#EDEDEF]">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm text-text-secondary dark:text-[#9CA3AF]">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 text-center">
        <h2 className="font-heading text-2xl font-bold text-text-primary dark:text-[#EDEDEF]">
          Ready to find your flow?
        </h2>
        <p className="mt-2 text-text-secondary dark:text-[#9CA3AF]">
          No sign-up. No tracking. Just sounds.
        </p>
        <Link
          to="/mix"
          className="mt-6 inline-block rounded-lg bg-primary px-8 py-3 font-heading font-semibold text-white shadow-md transition-all hover:bg-primary-hover hover:shadow-lg dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
        >
          Start Mixing
        </Link>
      </section>
    </div>
  );
}

export default LandingPage;

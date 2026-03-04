import { useMemo } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { useStatsStore } from "@/stores/statsStore";

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: (props: { unlocked: boolean }) => React.ReactNode;
  check: (stats: {
    totalSessions: number;
    totalFocusMinutes: number;
    currentStreak: number;
    longestStreak: number;
    uniqueSoundsUsed: number;
    savedMixes: number;
  }) => boolean;
}

function BadgeSvg({
  children,
  unlocked,
  color,
}: {
  children: React.ReactNode;
  unlocked: boolean;
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 56 56"
      className={clsx(
        "size-14 transition-all duration-300",
        unlocked ? "" : "grayscale opacity-30"
      )}
      fill="none"
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle
        cx="28"
        cy="28"
        r="26"
        stroke={unlocked ? color : "#6B7280"}
        strokeWidth="2"
        opacity={unlocked ? 0.3 : 0.2}
      />
      {/* Inner filled circle */}
      <circle
        cx="28"
        cy="28"
        r="22"
        fill={unlocked ? color : "#6B7280"}
        opacity={unlocked ? 0.12 : 0.06}
      />
      {children}
    </svg>
  );
}

// Achievement badge icons — custom SVG illustrations
function FirstSessionIcon({ unlocked }: { unlocked: boolean }) {
  const color = unlocked ? "#2DD4A8" : "#6B7280";
  return (
    <BadgeSvg unlocked={unlocked} color="#2DD4A8">
      {/* Play triangle */}
      <path
        d="M24 20 L36 28 L24 36Z"
        fill={color}
        opacity={unlocked ? 0.8 : 0.4}
      />
    </BadgeSvg>
  );
}

function TenSessionsIcon({ unlocked }: { unlocked: boolean }) {
  const color = unlocked ? "#5A8EC2" : "#6B7280";
  return (
    <BadgeSvg unlocked={unlocked} color="#5A8EC2">
      {/* Stack of lines (sessions) */}
      <rect x="20" y="19" width="16" height="2.5" rx="1" fill={color} opacity={unlocked ? 0.6 : 0.3} />
      <rect x="20" y="24" width="16" height="2.5" rx="1" fill={color} opacity={unlocked ? 0.7 : 0.3} />
      <rect x="20" y="29" width="16" height="2.5" rx="1" fill={color} opacity={unlocked ? 0.8 : 0.3} />
      <rect x="20" y="34" width="12" height="2.5" rx="1" fill={color} opacity={unlocked ? 0.5 : 0.3} />
    </BadgeSvg>
  );
}

function OneHourIcon({ unlocked }: { unlocked: boolean }) {
  const color = unlocked ? "#D4A847" : "#6B7280";
  return (
    <BadgeSvg unlocked={unlocked} color="#D4A847">
      {/* Clock face */}
      <circle cx="28" cy="28" r="10" stroke={color} strokeWidth="2" opacity={unlocked ? 0.6 : 0.3} fill="none" />
      {/* Clock hands */}
      <line x1="28" y1="28" x2="28" y2="22" stroke={color} strokeWidth="2" strokeLinecap="round" opacity={unlocked ? 0.8 : 0.4} />
      <line x1="28" y1="28" x2="33" y2="28" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={unlocked ? 0.7 : 0.4} />
    </BadgeSvg>
  );
}

function TenHoursIcon({ unlocked }: { unlocked: boolean }) {
  const color = unlocked ? "#C27A5B" : "#6B7280";
  return (
    <BadgeSvg unlocked={unlocked} color="#C27A5B">
      {/* Flame / fire */}
      <path
        d="M28 18 C28 18 22 26 22 31 C22 35.4 24.7 38 28 38 C31.3 38 34 35.4 34 31 C34 26 28 18 28 18Z"
        fill={color}
        opacity={unlocked ? 0.7 : 0.3}
      />
      <path
        d="M28 26 C28 26 25 30 25 32 C25 33.7 26.3 35 28 35 C29.7 35 31 33.7 31 32 C31 30 28 26 28 26Z"
        fill={unlocked ? "#FFF" : "#9CA3AF"}
        opacity={unlocked ? 0.4 : 0.15}
      />
    </BadgeSvg>
  );
}

function ThreeDayStreakIcon({ unlocked }: { unlocked: boolean }) {
  const color = unlocked ? "#4CAF8A" : "#6B7280";
  return (
    <BadgeSvg unlocked={unlocked} color="#4CAF8A">
      {/* Three ascending bars */}
      <rect x="19" y="32" width="5" height="6" rx="1.5" fill={color} opacity={unlocked ? 0.6 : 0.3} />
      <rect x="26" y="26" width="5" height="12" rx="1.5" fill={color} opacity={unlocked ? 0.7 : 0.3} />
      <rect x="33" y="20" width="5" height="18" rx="1.5" fill={color} opacity={unlocked ? 0.8 : 0.3} />
    </BadgeSvg>
  );
}

function SevenDayStreakIcon({ unlocked }: { unlocked: boolean }) {
  const color = unlocked ? "#8B7EC8" : "#6B7280";
  return (
    <BadgeSvg unlocked={unlocked} color="#8B7EC8">
      {/* Star */}
      <path
        d="M28 17 L30.5 24.5 L38.5 24.5 L32 29.5 L34.5 37 L28 32.5 L21.5 37 L24 29.5 L17.5 24.5 L25.5 24.5Z"
        fill={color}
        opacity={unlocked ? 0.7 : 0.3}
      />
    </BadgeSvg>
  );
}

function FiftySessions({ unlocked }: { unlocked: boolean }) {
  const color = unlocked ? "#E09070" : "#6B7280";
  return (
    <BadgeSvg unlocked={unlocked} color="#E09070">
      {/* Trophy */}
      <path
        d="M22 20 L34 20 L33 30 C33 33 30.5 35 28 35 C25.5 35 23 33 23 30Z"
        fill={color}
        opacity={unlocked ? 0.7 : 0.3}
      />
      {/* Trophy handles */}
      <path d="M22 22 C19 22 18 25 19 27 L22 27" stroke={color} strokeWidth="1.5" fill="none" opacity={unlocked ? 0.5 : 0.2} strokeLinecap="round" />
      <path d="M34 22 C37 22 38 25 37 27 L34 27" stroke={color} strokeWidth="1.5" fill="none" opacity={unlocked ? 0.5 : 0.2} strokeLinecap="round" />
      {/* Base */}
      <rect x="25" y="35" width="6" height="2" rx="1" fill={color} opacity={unlocked ? 0.5 : 0.2} />
    </BadgeSvg>
  );
}

function SoundExplorerIcon({ unlocked }: { unlocked: boolean }) {
  const color = unlocked ? "#7DB4E0" : "#6B7280";
  return (
    <BadgeSvg unlocked={unlocked} color="#7DB4E0">
      {/* Compass / explorer */}
      <circle cx="28" cy="28" r="10" stroke={color} strokeWidth="1.5" opacity={unlocked ? 0.5 : 0.2} fill="none" />
      {/* Compass needle */}
      <path d="M28 20 L30 28 L28 36 L26 28Z" fill={color} opacity={unlocked ? 0.7 : 0.3} />
      {/* Cardinal dots */}
      <circle cx="28" cy="17" r="1" fill={color} opacity={unlocked ? 0.5 : 0.2} />
      <circle cx="39" cy="28" r="1" fill={color} opacity={unlocked ? 0.5 : 0.2} />
    </BadgeSvg>
  );
}

function HundredHoursIcon({ unlocked }: { unlocked: boolean }) {
  const color = unlocked ? "#F0C75E" : "#6B7280";
  return (
    <BadgeSvg unlocked={unlocked} color="#F0C75E">
      {/* Crown */}
      <path
        d="M18 34 L20 22 L25 28 L28 20 L31 28 L36 22 L38 34Z"
        fill={color}
        opacity={unlocked ? 0.7 : 0.3}
      />
      <rect x="18" y="34" width="20" height="3" rx="1" fill={color} opacity={unlocked ? 0.5 : 0.2} />
      {/* Jewels */}
      <circle cx="23" cy="24" r="1" fill={unlocked ? "#FFF" : "#9CA3AF"} opacity={unlocked ? 0.5 : 0.15} />
      <circle cx="28" cy="22" r="1" fill={unlocked ? "#FFF" : "#9CA3AF"} opacity={unlocked ? 0.5 : 0.15} />
      <circle cx="33" cy="24" r="1" fill={unlocked ? "#FFF" : "#9CA3AF"} opacity={unlocked ? 0.5 : 0.15} />
    </BadgeSvg>
  );
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-session",
    name: "First Focus",
    description: "Complete your first Pomodoro session",
    icon: FirstSessionIcon,
    check: (s) => s.totalSessions >= 1,
  },
  {
    id: "one-hour",
    name: "Hour of Power",
    description: "Accumulate 60 minutes of focus time",
    icon: OneHourIcon,
    check: (s) => s.totalFocusMinutes >= 60,
  },
  {
    id: "ten-sessions",
    name: "Getting Consistent",
    description: "Complete 10 focus sessions",
    icon: TenSessionsIcon,
    check: (s) => s.totalSessions >= 10,
  },
  {
    id: "three-day-streak",
    name: "Three-Day Run",
    description: "Maintain a 3-day focus streak",
    icon: ThreeDayStreakIcon,
    check: (s) => s.longestStreak >= 3,
  },
  {
    id: "sound-explorer",
    name: "Sound Explorer",
    description: "Use 10 different sounds",
    icon: SoundExplorerIcon,
    check: (s) => s.uniqueSoundsUsed >= 10,
  },
  {
    id: "ten-hours",
    name: "Deep Work",
    description: "Accumulate 10 hours of focus time",
    icon: TenHoursIcon,
    check: (s) => s.totalFocusMinutes >= 600,
  },
  {
    id: "seven-day-streak",
    name: "Week Warrior",
    description: "Maintain a 7-day focus streak",
    icon: SevenDayStreakIcon,
    check: (s) => s.longestStreak >= 7,
  },
  {
    id: "fifty-sessions",
    name: "Fifty & Focused",
    description: "Complete 50 focus sessions",
    icon: FiftySessions,
    check: (s) => s.totalSessions >= 50,
  },
  {
    id: "hundred-hours",
    name: "Centurion",
    description: "Accumulate 100 hours of focus time",
    icon: HundredHoursIcon,
    check: (s) => s.totalFocusMinutes >= 6000,
  },
];

function AchievementsSection() {
  const totalSessions = useStatsStore((s) => s.totalSessions);
  const totalFocusMinutes = useStatsStore((s) => s.totalFocusMinutes);
  const currentStreak = useStatsStore((s) => s.currentStreak);
  const longestStreak = useStatsStore((s) => s.longestStreak);
  const lifetimeSoundUsage = useStatsStore((s) => s.lifetimeSoundUsage);
  const savedMixesCount = useMemo(() => {
    try {
      const stored = localStorage.getItem("focusdrift-saves");
      if (!stored) return 0;
      const parsed: unknown = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed.length : 0;
    } catch {
      return 0;
    }
  }, []);

  const uniqueSoundsUsed = useMemo(
    () => Object.keys(lifetimeSoundUsage).filter((k) => (lifetimeSoundUsage[k] ?? 0) > 0).length,
    [lifetimeSoundUsage]
  );

  const stats = useMemo(
    () => ({
      totalSessions,
      totalFocusMinutes,
      currentStreak,
      longestStreak,
      uniqueSoundsUsed,
      savedMixes: savedMixesCount,
    }),
    [totalSessions, totalFocusMinutes, currentStreak, longestStreak, uniqueSoundsUsed, savedMixesCount]
  );

  const results = useMemo(
    () =>
      ACHIEVEMENTS.map((a) => ({
        ...a,
        unlocked: a.check(stats),
      })),
    [stats]
  );

  const unlockedCount = results.filter((r) => r.unlocked).length;

  if (totalSessions === 0) return null;

  return (
    <div className="rounded-xl bg-surface p-5 shadow-sm dark:bg-[#1E1E24]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
          Milestones
        </h2>
        <span className="text-xs font-medium tabular-nums text-text-muted dark:text-[#9CA3AF]">
          {unlockedCount}/{ACHIEVEMENTS.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-border dark:bg-[#2E2E36]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(unlockedCount / ACHIEVEMENTS.length) * 100}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="h-full rounded-full bg-primary dark:bg-[#2DD4A8]"
        />
      </div>

      {/* Achievement badges grid */}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-3">
        {results.map((achievement, i) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className={clsx(
              "group flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition-all",
              achievement.unlocked
                ? "border-primary/20 bg-primary/[0.03] dark:border-[#2DD4A8]/15 dark:bg-[#2DD4A8]/[0.03]"
                : "border-border dark:border-[#2E2E36]"
            )}
          >
            <achievement.icon unlocked={achievement.unlocked} />
            <span
              className={clsx(
                "font-heading text-[11px] font-semibold leading-tight",
                achievement.unlocked
                  ? "text-text-primary dark:text-[#EDEDEF]"
                  : "text-text-muted dark:text-[#9CA3AF]"
              )}
            >
              {achievement.name}
            </span>
            <span className="text-[9px] leading-tight text-text-muted dark:text-[#9CA3AF]">
              {achievement.description}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default AchievementsSection;

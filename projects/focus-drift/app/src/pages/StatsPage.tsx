import { useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Flame, Clock, BarChart3, Music2, Trophy, ArrowRight, Database, Download } from "lucide-react";
import clsx from "clsx";
import { useStatsStore } from "@/stores/statsStore";
import { SOUND_CATALOG } from "@/lib/sounds";
import AchievementsSection from "@/components/stats/Achievements";
import DailyGoalCard from "@/components/stats/DailyGoalCard";
import CategoryBreakdown from "@/components/stats/CategoryBreakdown";
import { CATEGORY_BG_SOLID, CATEGORY_TEXT } from "@/lib/categoryColors";
import type { SoundCategory } from "@/types";

function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function getWeekDayLabel(dateStr: string): string {
  const d = new Date(dateStr + "T12:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short" });
}

function EmptyStatsIllustration() {
  return (
    <svg viewBox="0 0 200 160" className="mx-auto w-48 text-text-muted dark:text-[#9CA3AF]" fill="none">
      {/* Bar chart outline */}
      <rect x="30" y="120" width="20" height="8" rx="3" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <rect x="60" y="110" width="20" height="18" rx="3" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <rect x="90" y="95" width="20" height="33" rx="3" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <rect x="120" y="105" width="20" height="23" rx="3" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <rect x="150" y="115" width="20" height="13" rx="3" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      {/* Baseline */}
      <line x1="25" y1="132" x2="175" y2="132" stroke="currentColor" strokeWidth="1.5" opacity="0.2" />
      {/* Headphones above */}
      <path d="M80 50 Q80 25 100 25 Q120 25 120 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
      <rect x="72" y="48" width="12" height="18" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.4" />
      <rect x="116" y="48" width="12" height="18" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.4" />
      {/* Sound waves */}
      <circle cx="100" cy="38" r="6" stroke="currentColor" strokeWidth="1" opacity="0.2" />
      <circle cx="100" cy="38" r="12" stroke="currentColor" strokeWidth="1" opacity="0.1" />
    </svg>
  );
}

function StatsPage() {
  const dailyStats = useStatsStore((s) => s.dailyStats);
  const currentStreak = useStatsStore((s) => s.currentStreak);
  const longestStreak = useStatsStore((s) => s.longestStreak);
  const totalFocusMinutes = useStatsStore((s) => s.totalFocusMinutes);
  const totalSessions = useStatsStore((s) => s.totalSessions);
  const lifetimeSoundUsage = useStatsStore((s) => s.lifetimeSoundUsage);

  const hasData = totalSessions > 0;

  // Last 7 days of data
  const weekData = useMemo(() => {
    const days: { date: string; focusMinutes: number; sessions: number }[] = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      const dayStats = dailyStats.find((s) => s.date === dateStr);
      days.push({
        date: dateStr,
        focusMinutes: dayStats?.focusMinutes ?? 0,
        sessions: dayStats?.sessionsCompleted ?? 0,
      });
    }
    return days;
  }, [dailyStats]);

  const maxMinutes = useMemo(
    () => Math.max(1, ...weekData.map((d) => d.focusMinutes)),
    [weekData]
  );

  // Top 5 sounds by lifetime usage
  const topSounds = useMemo(() => {
    return Object.entries(lifetimeSoundUsage)
      .filter(([, mins]) => mins > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id, mins]) => {
        const sound = SOUND_CATALOG.find((s) => s.id === id);
        return {
          id,
          name: sound?.name ?? id,
          category: sound?.category ?? ("nature" as SoundCategory),
          minutes: mins,
        };
      });
  }, [lifetimeSoundUsage]);

  const topSoundMax = useMemo(
    () => Math.max(1, ...topSounds.map((s) => s.minutes)),
    [topSounds]
  );

  // Today's stats
  const todayStats = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return dailyStats.find((d) => d.date === today);
  }, [dailyStats]);

  if (!hasData) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-2xl px-4 py-16 text-center"
      >
        <EmptyStatsIllustration />
        <h1 className="mt-6 font-heading text-2xl font-bold text-text-primary dark:text-[#EDEDEF]">
          No focus stats yet
        </h1>
        <p className="mt-2 text-text-secondary dark:text-[#9CA3AF]">
          Complete a Pomodoro session to start tracking your focus time.
        </p>
        <Link
          to="/mix"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 font-heading font-semibold text-white transition-colors hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
        >
          Start Mixing
          <ArrowRight className="size-4" />
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-3xl px-4 py-8"
    >
      <h1 className="mb-8 font-heading text-2xl font-bold text-text-primary dark:text-[#EDEDEF]">
        Focus Stats
      </h1>

      {/* Top stats cards */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          icon={<Clock className="size-5" />}
          label="Total Focus"
          value={formatMinutes(totalFocusMinutes)}
          color="text-primary dark:text-[#2DD4A8]"
        />
        <StatCard
          icon={<BarChart3 className="size-5" />}
          label="Sessions"
          value={String(totalSessions)}
          color="text-accent dark:text-[#A89FD4]"
        />
        <StatCard
          icon={<Flame className="size-5" />}
          label="Current Streak"
          value={`${currentStreak} day${currentStreak !== 1 ? "s" : ""}`}
          color="text-secondary dark:text-[#F0C75E]"
        />
        <StatCard
          icon={<Trophy className="size-5" />}
          label="Best Streak"
          value={`${longestStreak} day${longestStreak !== 1 ? "s" : ""}`}
          color="text-success dark:text-[#5DDBA8]"
        />
      </div>

      {/* Today's summary + Daily Goal */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {todayStats && todayStats.sessionsCompleted > 0 && (
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-5 dark:border-[#2DD4A8]/20 dark:bg-[#2DD4A8]/5">
            <h2 className="mb-1 font-heading text-sm font-semibold text-primary dark:text-[#2DD4A8]">
              Today
            </h2>
            <p className="text-2xl font-bold text-text-primary dark:text-[#EDEDEF]">
              {formatMinutes(todayStats.focusMinutes)}
            </p>
            <p className="mt-1 text-xs text-text-secondary dark:text-[#9CA3AF]">
              {todayStats.sessionsCompleted} session{todayStats.sessionsCompleted !== 1 ? "s" : ""} completed
            </p>
          </div>
        )}
        <DailyGoalCard todayMinutes={todayStats?.focusMinutes ?? 0} />
      </div>

      {/* Weekly chart */}
      <div className="mb-8 rounded-xl bg-surface p-5 shadow-sm dark:bg-[#1E1E24]">
        <h2 className="mb-4 font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
          This Week
        </h2>
        <div className="flex items-end gap-2" style={{ height: 120 }}>
          {weekData.map((day, i) => {
            const height = day.focusMinutes > 0
              ? Math.max(8, (day.focusMinutes / maxMinutes) * 100)
              : 4;
            const isToday = i === weekData.length - 1;

            return (
              <div key={day.date} className="flex flex-1 flex-col items-center gap-1.5">
                {day.focusMinutes > 0 && (
                  <span className="text-[10px] font-medium text-text-secondary dark:text-[#9CA3AF]">
                    {formatMinutes(day.focusMinutes)}
                  </span>
                )}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height }}
                  transition={{ delay: i * 0.05, duration: 0.4, ease: "easeOut" }}
                  className={clsx(
                    "w-full rounded-t-md transition-colors",
                    day.focusMinutes > 0
                      ? isToday
                        ? "bg-primary dark:bg-[#2DD4A8]"
                        : "bg-primary/40 dark:bg-[#2DD4A8]/40"
                      : "bg-border dark:bg-[#2E2E36]"
                  )}
                  style={{ minHeight: height }}
                />
                <span
                  className={clsx(
                    "text-[10px] font-medium",
                    isToday
                      ? "text-primary dark:text-[#2DD4A8]"
                      : "text-text-muted dark:text-[#9CA3AF]"
                  )}
                >
                  {getWeekDayLabel(day.date)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements / Milestones */}
      <div className="mb-8">
        <AchievementsSection />
      </div>

      {/* Top sounds */}
      {topSounds.length > 0 && (
        <div className="rounded-xl bg-surface p-5 shadow-sm dark:bg-[#1E1E24]">
          <div className="mb-4 flex items-center gap-2">
            <Music2 className="size-4 text-accent dark:text-[#A89FD4]" />
            <h2 className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
              Most Used Sounds
            </h2>
          </div>
          <div className="space-y-3">
            {topSounds.map((sound, i) => (
              <motion.div
                key={sound.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3"
              >
                <span
                  className={clsx(
                    "flex size-6 items-center justify-center rounded-full text-xs font-bold text-white",
                    CATEGORY_BG_SOLID[sound.category]
                  )}
                >
                  {i + 1}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text-primary dark:text-[#EDEDEF]">
                      {sound.name}
                    </span>
                    <span className={clsx("text-xs font-medium", CATEGORY_TEXT[sound.category])}>
                      {formatMinutes(sound.minutes)}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-border dark:bg-[#2E2E36]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(sound.minutes / topSoundMax) * 100}%` }}
                      transition={{ delay: 0.2 + i * 0.06, duration: 0.5, ease: "easeOut" }}
                      className={clsx("h-full rounded-full", CATEGORY_BG_SOLID[sound.category])}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Category breakdown */}
      <div className="mt-8">
        <CategoryBreakdown />
      </div>

      {/* Manage data link */}
      <Link
        to="/data"
        className="group mt-8 flex items-center gap-4 rounded-xl border border-border p-5 transition-all hover:border-primary/30 hover:shadow-sm dark:border-[#2E2E36] dark:hover:border-[#2DD4A8]/30"
      >
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 transition-colors group-hover:bg-accent/15 dark:bg-[#A89FD4]/10 dark:group-hover:bg-[#A89FD4]/15">
          <Database className="size-5 text-accent dark:text-[#A89FD4]" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
            Manage Your Data
          </p>
          <p className="mt-0.5 text-xs text-text-secondary dark:text-[#9CA3AF]">
            Export, import, or clear your saved mixes, stats, and preferences
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-text-muted transition-colors group-hover:text-primary dark:text-[#9CA3AF] dark:group-hover:text-[#2DD4A8]">
          <Download className="size-3.5" />
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </div>
      </Link>
    </motion.div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <div className="rounded-xl bg-surface p-4 shadow-sm dark:bg-[#1E1E24]">
      <div className={clsx("mb-2", color)}>{icon}</div>
      <p className="text-lg font-bold text-text-primary dark:text-[#EDEDEF]">{value}</p>
      <p className="text-xs text-text-muted dark:text-[#9CA3AF]">{label}</p>
    </div>
  );
}

export default StatsPage;

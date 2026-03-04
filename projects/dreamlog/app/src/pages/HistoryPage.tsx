import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Calendar, Search, Moon } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { NightSky } from "@/components/illustrations/NightSky";
import { getAllSleepLogs } from "@/lib/db/sleep-logs";
import { formatDate, formatDuration, getSleepDuration, formatTime } from "@/lib/utils/dates";
import { cn } from "@/lib/utils/cn";
import type { SleepLog } from "@/types/sleep-log";

export function HistoryPage() {
  const [logs, setLogs] = useState<SleepLog[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    const allLogs = await getAllSleepLogs();
    setLogs(allLogs);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const filtered = search
    ? logs.filter(
        (l) =>
          l.date.includes(search) ||
          l.notes.toLowerCase().includes(search.toLowerCase())
      )
    : logs;

  if (loading) return null;

  if (logs.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 text-center"
      >
        <NightSky className="h-32 w-32" />
        <h2 className="text-lg font-bold text-moonlight">No entries yet</h2>
        <p className="text-sm text-mist">
          Your sleep history will appear here after your first log.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <PageHeader
        title="History"
        subtitle={`${logs.length} entries`}
      />

      <div className="flex items-center gap-2 rounded-xl border border-dusk-light bg-dusk px-3 py-2">
        <Search className="size-4 text-mist" />
        <input
          type="text"
          placeholder="Search by date or notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent text-sm text-moonlight placeholder:text-mist/50 focus:outline-none"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-12 text-center">
          <Moon className="size-8 text-mist/40" />
          <p className="text-sm text-mist">No entries match this filter</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((log) => (
            <Card key={log.id} className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-3.5 text-mist" />
                    <span className="text-sm font-semibold text-moonlight">
                      {formatDate(log.date)}
                    </span>
                  </div>
                  <div className="flex gap-3 text-xs text-mist">
                    <span>
                      {formatTime(log.bedtime)} - {formatTime(log.wakeTime)}
                    </span>
                    <span>
                      {formatDuration(
                        getSleepDuration(log.bedtime, log.wakeTime)
                      )}
                    </span>
                    {log.wakeUps > 0 && (
                      <span className="text-peach">
                        {log.wakeUps} wake-up{log.wakeUps !== 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                  {log.notes && (
                    <p className="mt-1 text-xs text-mist/70">{log.notes}</p>
                  )}
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={cn(
                      "flex size-10 items-center justify-center rounded-xl text-lg font-bold",
                      log.sleepQuality >= 8
                        ? "bg-mint/15 text-mint"
                        : log.sleepQuality >= 5
                          ? "bg-amber/15 text-amber"
                          : "bg-coral/15 text-coral"
                    )}
                  >
                    {log.sleepQuality}
                  </div>
                  <span className="text-[10px] text-mist">quality</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </motion.div>
  );
}

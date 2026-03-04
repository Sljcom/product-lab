import type { SleepLog } from "@/types/sleep-log";
import type { Habit } from "@/types/habit";

export function exportToJSON(logs: SleepLog[], habits: Habit[]): string {
  const data = {
    exportDate: new Date().toISOString(),
    version: "1.0",
    habits,
    sleepLogs: logs,
  };
  return JSON.stringify(data, null, 2);
}

export function exportToCSV(logs: SleepLog[], habits: Habit[]): string {
  const habitNames = habits.map((h) => h.name);
  const headers = [
    "Date",
    "Sleep Quality",
    "Bedtime",
    "Wake Time",
    "Wake-ups",
    "Restedness",
    ...habitNames,
    "Notes",
  ];

  const rows = logs.map((log) => {
    const habitValues = habits.map((habit) => {
      const entry = log.habits.find((h) => h.habitId === habit.id);
      return entry ? String(entry.value) : "";
    });
    return [
      log.date,
      String(log.sleepQuality),
      log.bedtime,
      log.wakeTime,
      String(log.wakeUps),
      String(log.restedness),
      ...habitValues,
      `"${log.notes.replace(/"/g, '""')}"`,
    ].join(",");
  });

  return [headers.join(","), ...rows].join("\n");
}

export function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Moon } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SleepQualityInput } from "@/components/log/SleepQualityInput";
import { SleepTimesInput } from "@/components/log/SleepTimesInput";
import { HabitGrid } from "@/components/log/HabitGrid";
import { NotesInput } from "@/components/log/NotesInput";
import { Counter } from "@/components/ui/Counter";
import { Slider } from "@/components/ui/Slider";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useLogStore } from "@/stores/useLogStore";
import { initDefaultHabits } from "@/lib/db/habits";
import { addSleepLog, getSleepLogByDate, updateSleepLog } from "@/lib/db/sleep-logs";
import { getToday } from "@/lib/utils/dates";
import type { Habit } from "@/types/habit";

export function LogPage() {
  const navigate = useNavigate();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [existingLogId, setExistingLogId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const store = useLogStore();

  const loadData = useCallback(async () => {
    const h = await initDefaultHabits();
    setHabits(h);

    const today = getToday();
    const existing = await getSleepLogByDate(today);
    if (existing) {
      setExistingLogId(existing.id);
      store.setSleepQuality(existing.sleepQuality);
      store.setBedtime(existing.bedtime);
      store.setWakeTime(existing.wakeTime);
      store.setWakeUps(existing.wakeUps);
      store.setRestedness(existing.restedness);
      store.setNotes(existing.notes);
      for (const entry of existing.habits) {
        store.setHabitValue(entry.habitId, entry.value);
      }
    } else {
      store.reset(today);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleSave() {
    store.setIsSaving(true);
    const input = {
      date: store.date || getToday(),
      sleepQuality: store.sleepQuality,
      bedtime: store.bedtime,
      wakeTime: store.wakeTime,
      wakeUps: store.wakeUps,
      restedness: store.restedness,
      habits: store.habits,
      notes: store.notes,
    };

    if (existingLogId) {
      await updateSleepLog(existingLogId, input);
    } else {
      await addSleepLog(input);
    }

    store.setIsSaving(false);
    setSaved(true);
    setTimeout(() => navigate("/"), 1500);
  }

  if (saved) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex min-h-[60dvh] flex-col items-center justify-center gap-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex size-20 items-center justify-center rounded-full bg-teal/20"
        >
          <Check className="size-10 text-teal" />
        </motion.div>
        <h2 className="text-xl font-bold text-moonlight">Sleep Logged</h2>
        <p className="text-sm text-mist">Sweet dreams tonight!</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <PageHeader title="Log Sleep" />

      <Card glow>
        <SleepQualityInput
          value={store.sleepQuality}
          onChange={store.setSleepQuality}
        />
      </Card>

      <Card>
        <SleepTimesInput
          bedtime={store.bedtime}
          wakeTime={store.wakeTime}
          onBedtimeChange={store.setBedtime}
          onWakeTimeChange={store.setWakeTime}
        />
      </Card>

      <Card className="space-y-4">
        <div className="flex items-center gap-2">
          <Moon className="size-4 text-lavender-light" />
          <span className="text-sm font-medium text-mist">Wake-ups</span>
        </div>
        <Counter
          value={store.wakeUps}
          min={0}
          max={10}
          unit="times"
          onChange={store.setWakeUps}
        />
      </Card>

      <Card>
        <Slider
          value={store.restedness}
          min={1}
          max={10}
          label="How rested do you feel?"
          onChange={store.setRestedness}
        />
      </Card>

      <HabitGrid
        habits={habits}
        values={store.habits}
        onValueChange={store.setHabitValue}
      />

      <NotesInput value={store.notes} onChange={store.setNotes} />

      <Button
        className="w-full"
        size="lg"
        onClick={() => void handleSave()}
        disabled={store.isSaving}
      >
        {store.isSaving ? "Saving..." : existingLogId ? "Update Log" : "Save Log"}
      </Button>
    </motion.div>
  );
}

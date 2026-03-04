import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ConsistencyScore from "@/components/ConsistencyScore";
import HabitList from "@/features/habits/HabitList";
import HabitForm from "@/features/habits/HabitForm";
import GraceDayPicker from "@/features/habits/GraceDayPicker";
import GardenScene from "@/features/garden/GardenScene";
import Modal from "@/components/Modal";
import { useHabitStore } from "@/stores/habitStore";
import { useSettingsStore } from "@/stores/settingsStore";
import { useAuthStore } from "@/stores/authStore";
import { calculateOverallConsistency, getEncouragementLevel } from "@/lib/consistency";
import { ENCOURAGEMENT_MESSAGES, MAX_FREE_HABITS } from "@/lib/constants";
import type { HabitSchedule } from "@/types/habit";

// Module-level random seed for encouragement message selection
const MESSAGE_SEED = Date.now() % 100;

function Dashboard() {
  const navigate = useNavigate();
  const { habits, entries, graceDays, addHabit, loadAll, isLoaded } = useHabitStore();
  const { onboardingComplete } = useSettingsStore();
  const { isPro } = useAuthStore();
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    if (!isLoaded) {
      loadAll();
    }
  }, [isLoaded, loadAll]);

  useEffect(() => {
    if (isLoaded && !onboardingComplete) {
      navigate("/onboarding");
    }
  }, [isLoaded, onboardingComplete, navigate]);

  const overallScore = useMemo(
    () => calculateOverallConsistency(habits, entries, graceDays),
    [habits, entries, graceDays],
  );

  const encouragementLevel = getEncouragementLevel(overallScore);
  const messages = ENCOURAGEMENT_MESSAGES[encouragementLevel];
  const message = messages[MESSAGE_SEED % messages.length] ?? messages[0];

  function handleAddHabit() {
    const activeCount = habits.filter((h) => !h.archivedAt).length;
    if (!isPro && activeCount >= MAX_FREE_HABITS) {
      navigate("/upgrade");
      return;
    }
    setShowAddModal(true);
  }

  async function handleSubmitHabit(data: {
    name: string;
    emoji: string;
    color: string;
    schedule: HabitSchedule;
  }) {
    await addHabit({
      id: crypto.randomUUID(),
      name: data.name,
      emoji: data.emoji,
      color: data.color,
      schedule: data.schedule,
      createdAt: new Date().toISOString(),
      order: habits.length,
    });
    setShowAddModal(false);
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin size-8 border-4 border-green-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="px-4 py-6 space-y-6">
      <div className="text-center space-y-3">
        <ConsistencyScore score={overallScore} size="lg" label="Overall Consistency" />
        <p className="text-sm text-gray-500 dark:text-gray-400 italic">{message}</p>
      </div>

      <button
        onClick={() => navigate("/garden")}
        className="w-full"
        aria-label="View garden"
      >
        <GardenScene compact />
      </button>

      <HabitList onAddHabit={handleAddHabit} />

      <GraceDayPicker />

      <Modal open={showAddModal} onClose={() => setShowAddModal(false)} title="Add a Habit">
        <HabitForm
          onSubmit={handleSubmitHabit}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>
    </div>
  );
}

export default Dashboard;

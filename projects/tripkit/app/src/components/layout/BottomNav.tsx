import { useNavigate, useParams } from "react-router-dom";
import { Home, CalendarDays, Vote, ListTodo, DollarSign } from "lucide-react";
import clsx from "clsx";
import { useMediaQuery } from "@/core/hooks/useMediaQuery";
import { useTripStore } from "@/stores/tripStore";

export function BottomNav() {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const { tripId } = useParams();
  const activeTab = useTripStore((s) => s.activeTab);
  const setActiveTab = useTripStore((s) => s.setActiveTab);
  const navigate = useNavigate();

  if (!isMobile || !tripId) return null;

  const tabItems = [
    { id: "itinerary" as const, icon: CalendarDays, label: "Itinerary" },
    { id: "votes" as const, icon: Vote, label: "Votes" },
    { id: "tasks" as const, icon: ListTodo, label: "Tasks" },
    { id: "expenses" as const, icon: DollarSign, label: "Expenses" },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white sm:hidden">
      <div className="flex items-center justify-around">
        {tabItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={clsx(
              "flex flex-col items-center gap-0.5 px-3 py-2 text-xs",
              activeTab === id ? "text-blue-600" : "text-gray-500"
            )}
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </button>
        ))}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex flex-col items-center gap-0.5 px-3 py-2 text-xs text-gray-500"
        >
          <Home className="h-5 w-5" />
          <span>Trips</span>
        </button>
      </div>
    </nav>
  );
}

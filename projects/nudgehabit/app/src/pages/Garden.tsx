import GardenScene from "@/features/garden/GardenScene";
import ProBadge from "@/components/ProBadge";
import { useAuthStore } from "@/stores/authStore";

function Garden() {
  const { isPro } = useAuthStore();

  return (
    <div className="px-4 py-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Your Garden</h1>
        {!isPro && <ProBadge message="Custom themes" />}
      </div>
      <GardenScene />
    </div>
  );
}

export default Garden;

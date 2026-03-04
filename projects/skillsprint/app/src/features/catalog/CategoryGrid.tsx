import clsx from "clsx";
import {
  DollarSign,
  ChefHat,
  Wrench,
  Car,
  Heart,
  Users,
} from "lucide-react";
import { CATEGORY_META, type SprintCategory } from "@/types/sprint";

const CATEGORY_ICONS: Record<SprintCategory, React.ElementType> = {
  finance: DollarSign,
  cooking: ChefHat,
  "home-repair": Wrench,
  "car-care": Car,
  health: Heart,
  "social-skills": Users,
};

const CATEGORIES = Object.keys(CATEGORY_META) as SprintCategory[];

interface CategoryGridProps {
  selected: SprintCategory | null;
  onSelect: (category: SprintCategory | null) => void;
}

export function CategoryGrid({ selected, onSelect }: CategoryGridProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={clsx(
          "rounded-full px-4 py-2 text-sm font-medium transition-colors",
          !selected
            ? "bg-primary-600 text-white"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        )}
      >
        All
      </button>
      {CATEGORIES.map((cat) => {
        const meta = CATEGORY_META[cat];
        const Icon = CATEGORY_ICONS[cat];
        return (
          <button
            key={cat}
            onClick={() => onSelect(selected === cat ? null : cat)}
            className={clsx(
              "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors",
              selected === cat
                ? "bg-primary-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            <Icon className="size-4" />
            {meta.label}
          </button>
        );
      })}
    </div>
  );
}

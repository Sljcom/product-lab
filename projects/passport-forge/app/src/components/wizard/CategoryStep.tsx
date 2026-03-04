"use client";

import {
  Shirt,
  Footprints,
  Briefcase,
  Coffee,
  Gem,
  Watch,
  Package,
} from "lucide-react";
import type { ProductCategory } from "@/types/database";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import Card from "@/components/ui/Card";
import clsx from "clsx";

const iconMap: Record<string, React.ElementType> = {
  Shirt,
  Footprints,
  Briefcase,
  Coffee,
  Gem,
  Watch,
  Package,
};

interface CategoryStepProps {
  selected: ProductCategory | null;
  onSelect: (category: ProductCategory) => void;
}

function CategoryStep({ selected, onSelect }: CategoryStepProps) {
  return (
    <div>
      <h2 className="font-serif text-xl text-ink mb-2">
        What type of product is this?
      </h2>
      <p className="text-sm text-slate mb-6">
        Select the category that best describes your product. This determines which
        compliance fields are required.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {PRODUCT_CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon] ?? Package;
          const isSelected = selected === cat.value;
          return (
            <button
              key={cat.value}
              onClick={() => onSelect(cat.value)}
              className={clsx(
                "flex flex-col items-center gap-2 p-4 rounded-card border-2 transition-all duration-150",
                "hover:border-forge-teal hover:shadow-card",
                isSelected
                  ? "border-forge-blue bg-forge-teal-light"
                  : "border-cloud bg-white",
              )}
            >
              <Icon className={clsx("h-8 w-8", isSelected ? "text-forge-blue" : "text-slate")} />
              <span className={clsx("text-sm font-medium", isSelected ? "text-forge-blue" : "text-charcoal")}>
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryStep;

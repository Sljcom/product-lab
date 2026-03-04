import { Layers, DollarSign, BarChart3 } from "lucide-react";
import { formatCurrency, formatNumber } from "@/lib/format";
import type { CollectionItem } from "@/types/collection";

interface CollectionStatsProps {
  items: CollectionItem[];
}

export function CollectionStats({ items }: CollectionStatsProps) {
  const totalItems = items.length;
  const totalValue = items.reduce((sum, i) => sum + (i.estimated_value ?? 0), 0);
  const categories = new Set(items.map((i) => i.category)).size;

  const stats = [
    { label: "Items", value: formatNumber(totalItems), icon: Layers },
    { label: "Est. Value", value: formatCurrency(totalValue), icon: DollarSign },
    { label: "Categories", value: categories.toString(), icon: BarChart3 },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-card border border-border bg-surface p-4 text-center"
        >
          <stat.icon className="mx-auto mb-2 h-5 w-5 text-amber" strokeWidth={1.5} />
          <div className="font-mono text-lg font-semibold text-ivory">{stat.value}</div>
          <div className="text-xs text-graphite">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}

import { Wrench, DollarSign, MessageSquare, Star } from 'lucide-react';
import { getRatingColor, getRatingLabel } from '@/lib/utils';
import type { Property } from '@/types/app';

interface PropertyStatsProps {
  property: Property;
}

export default function PropertyStats({ property }: PropertyStatsProps) {
  if (!property.reviewCount || property.reviewCount === 0) return null;

  const categories = [
    { label: 'Maintenance', score: property.maintenanceScore ?? 0, icon: Wrench, description: 'How quickly issues are fixed' },
    { label: 'Deposit Return', score: property.depositScore ?? 0, icon: DollarSign, description: 'Fairness of deposit handling' },
    { label: 'Communication', score: property.communicationScore ?? 0, icon: MessageSquare, description: 'Landlord responsiveness' },
    { label: 'Overall', score: property.avgRating ?? 0, icon: Star, description: 'Overall tenant experience' },
  ];

  return (
    <div className="bg-white rounded-card border border-mist shadow-card p-6">
      <h2 className="font-heading text-h4 text-slate-dark mb-4 section-accent">Rating Breakdown</h2>
      <div className="flex flex-col gap-4">
        {categories.map(cat => {
          const color = getRatingColor(cat.score);
          const label = getRatingLabel(cat.score);
          const Icon = cat.icon;
          return (
            <div key={cat.label} className="flex items-center gap-4">
              <div className="w-28 shrink-0">
                <div className="flex items-center gap-1.5 text-sm text-storm">
                  <Icon className="size-4 text-haze" />
                  <span className="font-heading font-medium">{cat.label}</span>
                </div>
                <span className="text-xs text-haze">{cat.description}</span>
              </div>
              <div className="flex-1 flex items-center gap-3">
                <div className="flex-1 h-2 bg-pearl rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${(cat.score / 5) * 100}%`, backgroundColor: color }}
                  />
                </div>
                <div className="w-12 text-right">
                  <span className="font-heading font-bold text-sm" style={{ color }}>
                    {cat.score.toFixed(1)}
                  </span>
                  <span className="text-xs text-haze">/5</span>
                </div>
                <span className="hidden sm:block text-xs font-heading font-medium w-16" style={{ color }}>
                  {label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

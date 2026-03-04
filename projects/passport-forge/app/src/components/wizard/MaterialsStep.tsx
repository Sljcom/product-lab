"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { ProductCategory, MaterialEntry } from "@/types/database";
import { COMMON_MATERIALS, COUNTRIES } from "@/lib/constants";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import clsx from "clsx";

interface MaterialsStepProps {
  category: ProductCategory;
  materials: MaterialEntry[];
  onAdd: (material: MaterialEntry) => void;
  onRemove: (index: number) => void;
  onUpdate: (index: number, material: MaterialEntry) => void;
}

function MaterialsStep({ category, materials, onAdd, onRemove, onUpdate }: MaterialsStepProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [newMaterial, setNewMaterial] = useState<MaterialEntry>({
    name: "",
    percentage: 0,
    origin_country: "",
  });

  const totalPercentage = materials.reduce((sum, m) => sum + m.percentage, 0);
  const remaining = 100 - totalPercentage;
  const materialOptions = (COMMON_MATERIALS[category] ?? COMMON_MATERIALS.other).map(
    (m) => ({ value: m, label: m }),
  );
  const countryOptions = COUNTRIES.map((c) => ({ value: c.code, label: c.name }));

  function handleAdd() {
    if (newMaterial.name && newMaterial.percentage > 0 && newMaterial.origin_country) {
      onAdd(newMaterial);
      setNewMaterial({ name: "", percentage: 0, origin_country: "" });
      setShowAdd(false);
    }
  }

  return (
    <div>
      <h2 className="font-serif text-xl text-ink mb-2">Material Composition</h2>
      <p className="text-sm text-slate mb-4">
        List all materials used in your product. Percentages must total 100%.
      </p>

      {/* Material pie chart preview */}
      {materials.length > 0 && (
        <div className="flex items-center gap-4 mb-6 p-4 bg-white rounded-card border border-cloud">
          <MaterialPieChart materials={materials} />
          <div className="flex-1 space-y-1">
            {materials.map((m, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="text-charcoal">{m.name}</span>
                <span className="font-mono text-xs text-slate">{m.percentage}%</span>
              </div>
            ))}
            <div className={clsx(
              "flex items-center justify-between text-sm font-medium pt-1 border-t border-cloud",
              totalPercentage === 100 ? "text-success" : "text-warning",
            )}>
              <span>Total</span>
              <span className="font-mono text-xs">{totalPercentage}%</span>
            </div>
          </div>
        </div>
      )}

      {/* Existing materials */}
      <div className="space-y-3 mb-4">
        {materials.map((material, index) => (
          <div key={index} className="flex items-center gap-2 p-3 bg-white rounded-button border border-cloud">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-ink truncate">{material.name}</p>
              <p className="text-xs text-slate">
                {material.percentage}% &middot; {COUNTRIES.find(c => c.code === material.origin_country)?.name ?? material.origin_country}
              </p>
            </div>
            <button
              onClick={() => onRemove(index)}
              className="p-1.5 text-slate hover:text-error transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Add material form */}
      {showAdd ? (
        <div className="p-4 bg-mist rounded-card space-y-3">
          <Select
            label="Material"
            options={materialOptions}
            placeholder="Select a material"
            value={newMaterial.name}
            onChange={(e) => setNewMaterial({ ...newMaterial, name: e.target.value })}
          />
          <Input
            label="Percentage"
            type="number"
            min={1}
            max={remaining}
            value={newMaterial.percentage || ""}
            onChange={(e) => setNewMaterial({ ...newMaterial, percentage: Number(e.target.value) })}
            hint={`${remaining}% remaining`}
          />
          <Select
            label="Source country"
            options={countryOptions}
            placeholder="Where is this material sourced?"
            value={newMaterial.origin_country}
            onChange={(e) => setNewMaterial({ ...newMaterial, origin_country: e.target.value })}
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={handleAdd}>Add Material</Button>
            <Button size="sm" variant="ghost" onClick={() => setShowAdd(false)}>Cancel</Button>
          </div>
        </div>
      ) : (
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowAdd(true)}
          disabled={totalPercentage >= 100}
        >
          <Plus className="h-4 w-4" />
          Add Material
        </Button>
      )}
    </div>
  );
}

const CHART_COLORS = ["#62B6CB", "#2D6A4F", "#CAA53D", "#8B5E3C", "#9B72AA", "#E07A5F", "#4A90D9", "#6B7280"];

function MaterialPieChart({ materials }: { materials: MaterialEntry[] }) {
  const total = materials.reduce((s, m) => s + m.percentage, 0);
  let currentAngle = 0;

  return (
    <svg viewBox="0 0 100 100" className="w-24 h-24 shrink-0">
      {materials.map((m, i) => {
        const angle = (m.percentage / Math.max(total, 1)) * 360;
        const startAngle = currentAngle;
        currentAngle += angle;

        const startRad = ((startAngle - 90) * Math.PI) / 180;
        const endRad = ((startAngle + angle - 90) * Math.PI) / 180;

        const x1 = 50 + 45 * Math.cos(startRad);
        const y1 = 50 + 45 * Math.sin(startRad);
        const x2 = 50 + 45 * Math.cos(endRad);
        const y2 = 50 + 45 * Math.sin(endRad);

        const largeArc = angle > 180 ? 1 : 0;
        const color = CHART_COLORS[i % CHART_COLORS.length] ?? "#6B7280";

        if (materials.length === 1) {
          return <circle key={i} cx="50" cy="50" r="45" fill={color} opacity="0.8" />;
        }

        return (
          <path
            key={i}
            d={`M 50 50 L ${x1} ${y1} A 45 45 0 ${largeArc} 1 ${x2} ${y2} Z`}
            fill={color}
            opacity="0.8"
          />
        );
      })}
      <circle cx="50" cy="50" r="22" fill="white" />
      <text x="50" y="53" textAnchor="middle" fontSize="12" fill="#1A1A2E" fontWeight="600">
        {total}%
      </text>
    </svg>
  );
}

export default MaterialsStep;

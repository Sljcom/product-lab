"use client";

import type { CareInstructions } from "@/types/database";
import { CARE_PRESETS, CERTIFICATIONS } from "@/lib/constants";
import Textarea from "@/components/ui/Textarea";
import Input from "@/components/ui/Input";
import clsx from "clsx";

interface CareStepProps {
  care_instructions: CareInstructions;
  repair_guidance: string;
  end_of_life: string;
  weight_grams: number | null;
  certifications: string[];
  onCareChange: (v: CareInstructions) => void;
  onRepairChange: (v: string) => void;
  onEndOfLifeChange: (v: string) => void;
  onWeightChange: (v: number | null) => void;
  onCertificationsChange: (v: string[]) => void;
}

function CareStep({
  care_instructions,
  repair_guidance,
  end_of_life,
  weight_grams,
  certifications,
  onCareChange,
  onRepairChange,
  onEndOfLifeChange,
  onWeightChange,
  onCertificationsChange,
}: CareStepProps) {
  function togglePreset(presetId: string) {
    const current = care_instructions.preset;
    const updated = current.includes(presetId)
      ? current.filter((p) => p !== presetId)
      : [...current, presetId];
    onCareChange({ ...care_instructions, preset: updated });
  }

  function toggleCertification(cert: string) {
    const updated = certifications.includes(cert)
      ? certifications.filter((c) => c !== cert)
      : [...certifications, cert];
    onCertificationsChange(updated);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-xl text-ink mb-2">
          Care, Sustainability & Details
        </h2>
        <p className="text-sm text-slate mb-4">
          Add care instructions, sustainability info, and product details.
        </p>
      </div>

      {/* Care presets */}
      <div>
        <p className="text-sm font-medium text-charcoal mb-2">Care instructions</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {CARE_PRESETS.map((preset) => {
            const selected = care_instructions.preset.includes(preset.id);
            return (
              <button
                key={preset.id}
                onClick={() => togglePreset(preset.id)}
                className={clsx(
                  "px-3 py-1.5 text-xs rounded-pill border transition-colors",
                  selected
                    ? "bg-forge-blue text-white border-forge-blue"
                    : "bg-white text-charcoal border-cloud hover:border-forge-teal",
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        <Textarea
          placeholder="Additional care instructions..."
          value={care_instructions.custom}
          onChange={(e) => onCareChange({ ...care_instructions, custom: e.target.value })}
          className="min-h-[60px]"
        />
      </div>

      {/* Repair guidance */}
      <Textarea
        label="Repair & maintenance guidance"
        placeholder="How can customers repair or maintain this product?"
        value={repair_guidance}
        onChange={(e) => onRepairChange(e.target.value)}
        hint="Optional. Helps extend product lifespan."
      />

      {/* End of life */}
      <Textarea
        label="End-of-life / recyclability"
        placeholder="How should this product be disposed of or recycled?"
        value={end_of_life}
        onChange={(e) => onEndOfLifeChange(e.target.value)}
        hint="Recommended for EU compliance."
      />

      {/* Weight */}
      <Input
        label="Product weight (grams)"
        type="number"
        min={1}
        placeholder="e.g., 250"
        value={weight_grams ?? ""}
        onChange={(e) => onWeightChange(e.target.value ? Number(e.target.value) : null)}
        hint="Optional."
      />

      {/* Certifications */}
      <div>
        <p className="text-sm font-medium text-charcoal mb-2">Certifications</p>
        <div className="flex flex-wrap gap-2">
          {CERTIFICATIONS.map((cert) => {
            const selected = certifications.includes(cert);
            return (
              <button
                key={cert}
                onClick={() => toggleCertification(cert)}
                className={clsx(
                  "px-3 py-1.5 text-xs rounded-pill border transition-colors",
                  selected
                    ? "bg-leaf-green text-white border-leaf-green"
                    : "bg-white text-charcoal border-cloud hover:border-leaf-green",
                )}
              >
                {cert}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default CareStep;

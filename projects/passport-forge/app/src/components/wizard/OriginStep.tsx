"use client";

import { COUNTRIES } from "@/lib/constants";
import Select from "@/components/ui/Select";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";

interface OriginStepProps {
  manufacturing_country: string;
  manufacturing_city: string;
  origin_story: string;
  onCountryChange: (v: string) => void;
  onCityChange: (v: string) => void;
  onStoryChange: (v: string) => void;
}

function OriginStep({
  manufacturing_country,
  manufacturing_city,
  origin_story,
  onCountryChange,
  onCityChange,
  onStoryChange,
}: OriginStepProps) {
  const countryOptions = COUNTRIES.map((c) => ({ value: c.code, label: c.name }));

  return (
    <div className="space-y-5">
      <h2 className="font-serif text-xl text-ink mb-2">
        Origin & Manufacturing
      </h2>
      <p className="text-sm text-slate mb-4">
        Where is this product made? This is required for EU Digital Product Passport compliance.
      </p>

      <Select
        label="Country of manufacture"
        options={countryOptions}
        placeholder="Select the manufacturing country"
        value={manufacturing_country}
        onChange={(e) => onCountryChange(e.target.value)}
      />

      <Input
        label="City / Region"
        placeholder="e.g., Porto, Northern Portugal"
        value={manufacturing_city}
        onChange={(e) => onCityChange(e.target.value)}
        hint="Optional but adds authenticity to your passport page."
      />

      <Textarea
        label="Origin story"
        placeholder="Tell the story of how this product is made — where you source materials, your craft process, why you make it this way. This appears on the passport page and helps customers connect with your brand."
        value={origin_story}
        onChange={(e) => onStoryChange(e.target.value)}
        hint="Optional. Up to 5,000 characters. Markdown supported."
      />
    </div>
  );
}

export default OriginStep;

'use client';

import { useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAddressAutocomplete } from '@/hooks/useAddressAutocomplete';
import type { ReviewFormData } from '@/types/app';
import type { AddressSuggestion } from '@/types/app';

interface Step1PropertyProps {
  data: ReviewFormData;
  onChange: (updates: Partial<ReviewFormData>) => void;
  onNext: () => void;
}

export default function Step1Property({ data, onChange, onNext }: Step1PropertyProps) {
  const { query, setQuery, suggestions, clearSuggestions } = useAddressAutocomplete();
  const [selectedAddress, setSelectedAddress] = useState(
    data.addressLine1 ? `${data.addressLine1}, ${data.city}, ${data.state} ${data.zip}` : ''
  );
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ReviewFormData, string>>>({});

  function selectSuggestion(sug: AddressSuggestion) {
    onChange({
      addressLine1: sug.address,
      city: sug.city,
      state: sug.state,
      zip: sug.zip,
    });
    setSelectedAddress(`${sug.address}, ${sug.city}, ${sug.state} ${sug.zip}`);
    setQuery('');
    clearSuggestions();
    setShowSuggestions(false);
  }

  function validate(): boolean {
    const newErrors: Partial<Record<keyof ReviewFormData, string>> = {};
    if (!data.addressLine1) newErrors.addressLine1 = 'Address is required';
    if (!data.tenancyStart) newErrors.tenancyStart = 'Move-in date is required';
    if (!data.isCurrent && !data.tenancyEnd) newErrors.tenancyEnd = 'Move-out date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleNext() {
    if (validate()) onNext();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading text-h3 text-slate-dark mb-1">Which property are you reviewing?</h2>
        <p className="text-sm text-haze">Start typing the address to search</p>
      </div>

      {/* Address search */}
      <div className="relative">
        <Input
          label="Property address"
          value={selectedAddress || query}
          onChange={e => {
            setSelectedAddress('');
            setQuery(e.target.value);
            setShowSuggestions(true);
            onChange({ addressLine1: '', city: '', state: '', zip: '' });
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          placeholder="e.g. 2847 N Clark St, Chicago, IL"
          leftIcon={<MapPin className="size-4" />}
          error={errors.addressLine1}
        />

        {/* Autocomplete dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-card border border-mist shadow-modal z-20">
            {suggestions.map(sug => (
              <button
                key={sug.id}
                type="button"
                onMouseDown={() => selectSuggestion(sug)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-fog text-left transition-colors border-b border-mist last:border-b-0"
              >
                <MapPin className="size-4 text-haze shrink-0" />
                <div>
                  <p className="text-body text-slate-dark">{sug.address}</p>
                  <p className="text-sm text-haze">{sug.city}, {sug.state} {sug.zip}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tenancy dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Move-in date"
          type="month"
          value={data.tenancyStart}
          onChange={e => onChange({ tenancyStart: e.target.value })}
          error={errors.tenancyStart}
        />
        {!data.isCurrent && (
          <Input
            label="Move-out date"
            type="month"
            value={data.tenancyEnd}
            onChange={e => onChange({ tenancyEnd: e.target.value })}
            error={errors.tenancyEnd}
          />
        )}
      </div>

      {/* Current tenant toggle */}
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={data.isCurrent}
          onChange={e => onChange({ isCurrent: e.target.checked, tenancyEnd: '' })}
          className="size-4 rounded border-mist text-radar-blue focus:ring-radar-blue"
        />
        <span className="text-body text-slate-dark">I currently live here</span>
      </label>

      <div className="flex justify-end">
        <Button variant="primary" onClick={handleNext}>
          Continue to Ratings
        </Button>
      </div>
    </div>
  );
}

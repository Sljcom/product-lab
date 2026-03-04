'use client';

import { useState } from 'react';
import { StarRatingInput } from '@/components/reviews/StarRating';
import Button from '@/components/ui/Button';
import type { ReviewFormData } from '@/types/app';

interface Step2RatingsProps {
  data: ReviewFormData;
  onChange: (updates: Partial<ReviewFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step2Ratings({ data, onChange, onNext, onBack }: Step2RatingsProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const ratingFields: Array<{ key: keyof ReviewFormData; label: string; description: string }> = [
    { key: 'overallRating', label: 'Overall Experience', description: 'Your overall impression of living here' },
    { key: 'maintenanceRating', label: 'Maintenance & Repairs', description: 'How quickly and well issues were fixed' },
    { key: 'communicationRating', label: 'Communication', description: 'Landlord responsiveness and professionalism' },
    { key: 'depositRating', label: 'Security Deposit', description: 'Fairness of deposit handling at move-out' },
    { key: 'conditionRating', label: 'Property Condition', description: 'Quality and upkeep of the building' },
  ];

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    for (const field of ratingFields) {
      if (!data[field.key] || (data[field.key] as number) < 1) {
        newErrors[field.key] = 'Please provide a rating';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading text-h3 text-slate-dark mb-1">Rate your experience</h2>
        <p className="text-sm text-haze">Be honest — your ratings help other renters make informed decisions</p>
      </div>

      <div className="flex flex-col gap-6">
        {ratingFields.map(field => (
          <div key={field.key} className="bg-fog rounded-card p-4">
            <StarRatingInput
              value={data[field.key] as number || 0}
              onChange={val => {
                onChange({ [field.key]: val });
                if (errors[field.key]) {
                  setErrors(prev => { const next = {...prev}; delete next[field.key]; return next; });
                }
              }}
              label={field.label}
              error={errors[field.key]}
            />
            <p className="text-xs text-haze mt-1 ml-1">{field.description}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between">
        <Button variant="secondary" onClick={onBack}>Back</Button>
        <Button variant="primary" onClick={() => { if (validate()) onNext(); }}>
          Continue to Review
        </Button>
      </div>
    </div>
  );
}

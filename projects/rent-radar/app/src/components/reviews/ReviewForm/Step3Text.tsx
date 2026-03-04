'use client';

import { useState } from 'react';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import PhotoUpload from '@/components/reviews/PhotoUpload';
import type { ReviewFormData } from '@/types/app';

interface Step3TextProps {
  data: ReviewFormData;
  onChange: (updates: Partial<ReviewFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const MIN_CHARS = 50;
const MAX_CHARS = 5000;

export default function Step3Text({ data, onChange, onNext, onBack }: Step3TextProps) {
  const [error, setError] = useState('');
  const charCount = data.reviewText.length;

  function validate(): boolean {
    if (charCount < MIN_CHARS) {
      setError(`Please write at least ${MIN_CHARS} characters (${MIN_CHARS - charCount} more needed)`);
      return false;
    }
    if (charCount > MAX_CHARS) {
      setError(`Review is too long (max ${MAX_CHARS} characters)`);
      return false;
    }
    setError('');
    return true;
  }

  const prompts = [
    'What was maintenance like? How quickly did issues get resolved?',
    'How was your security deposit handled?',
    'Was the landlord easy to communicate with?',
    'Would you recommend this property to a friend?',
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading text-h3 text-slate-dark mb-1">Write your review</h2>
        <p className="text-sm text-haze">Your experience will be anonymized — only your tenancy period will be shown</p>
      </div>

      {/* Prompts */}
      <div className="bg-sky-wash rounded-card p-4">
        <p className="text-sm font-heading font-semibold text-radar-blue mb-2">Consider mentioning:</p>
        <ul className="space-y-1">
          {prompts.map((p, i) => (
            <li key={i} className="text-sm text-storm flex items-start gap-2">
              <span className="text-radar-blue mt-0.5">•</span>
              {p}
            </li>
          ))}
        </ul>
      </div>

      <Textarea
        label="Your review"
        placeholder="Share the details of your experience…"
        value={data.reviewText}
        onChange={e => {
          onChange({ reviewText: e.target.value });
          if (error) setError('');
        }}
        rows={8}
        error={error}
        characterCount={charCount}
        maxCharacters={MAX_CHARS}
        hint={charCount < MIN_CHARS ? `Minimum ${MIN_CHARS} characters` : undefined}
      />

      <PhotoUpload
        photos={data.photos}
        onChange={photos => onChange({ photos })}
      />

      <div className="flex justify-between">
        <Button variant="secondary" onClick={onBack}>Back</Button>
        <Button variant="primary" onClick={() => { if (validate()) onNext(); }}>
          Continue to Verify
        </Button>
      </div>
    </div>
  );
}

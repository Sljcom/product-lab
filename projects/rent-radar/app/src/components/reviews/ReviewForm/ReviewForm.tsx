'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ReviewFormStepper from './ReviewFormStepper';
import Step1Property from './Step1Property';
import Step2Ratings from './Step2Ratings';
import Step3Text from './Step3Text';
import Step4Verify from './Step4Verify';
import ReviewSubmitted from '@/components/illustrations/ReviewSubmitted';
import Button from '@/components/ui/Button';
import type { ReviewFormData } from '@/types/app';
import Link from 'next/link';

const INITIAL_DATA: ReviewFormData = {
  addressLine1: '',
  city: '',
  state: '',
  zip: '',
  tenancyStart: '',
  tenancyEnd: '',
  isCurrent: false,
  overallRating: 0,
  maintenanceRating: 0,
  communicationRating: 0,
  depositRating: 0,
  conditionRating: 0,
  reviewText: '',
  photos: [],
};

interface ReviewFormProps {
  initialPropertyId?: string;
  initialAddress?: string;
}

export default function ReviewForm({ initialPropertyId, initialAddress }: ReviewFormProps) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<ReviewFormData>({
    ...INITIAL_DATA,
    propertyId: initialPropertyId,
    addressLine1: initialAddress ?? '',
  });

  function updateData(updates: Partial<ReviewFormData>) {
    setFormData(prev => ({ ...prev, ...updates }));
  }

  async function submitReview() {
    setLoading(true);
    setError(null);

    try {
      // Upload photos first
      const photoUrls: string[] = [];
      // Photos would be uploaded to Supabase Storage here
      // For MVP: include photo paths in FormData POST

      const formDataObj = new FormData();
      formDataObj.append('data', JSON.stringify({
        propertyId: formData.propertyId,
        addressLine1: formData.addressLine1,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        tenancyStart: formData.tenancyStart,
        tenancyEnd: formData.tenancyEnd || null,
        isCurrent: formData.isCurrent,
        overallRating: formData.overallRating,
        maintenanceRating: formData.maintenanceRating,
        communicationRating: formData.communicationRating,
        depositRating: formData.depositRating,
        conditionRating: formData.conditionRating,
        reviewText: formData.reviewText,
      }));

      // Append photos
      formData.photos.forEach((photo, i) => {
        formDataObj.append(`photo_${i}`, photo);
      });

      // Append lease doc if present
      if (formData.leaseDoc) {
        formDataObj.append('leaseDoc', formData.leaseDoc);
      }

      const res = await fetch('/api/reviews', {
        method: 'POST',
        body: formDataObj,
      });

      if (!res.ok) {
        const errorData = await res.json() as { error: string };
        throw new Error(errorData.error ?? 'Failed to submit review');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-8">
        <ReviewSubmitted className="w-64 h-auto mb-6" />
        <h2 className="font-heading text-h2 text-slate-dark mb-2">Review submitted!</h2>
        <p className="text-storm max-w-md mb-6">
          Your review is in our moderation queue. We'll notify you by email when it goes live — usually within 48 hours.
        </p>
        <div className="flex gap-3">
          <Link href="/">
            <Button variant="secondary">Back to home</Button>
          </Link>
          <Link href={`/search?q=${encodeURIComponent(formData.addressLine1)}`}>
            <Button variant="primary">View property</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ReviewFormStepper currentStep={step} totalSteps={4} />

      {error && (
        <div className="mb-4 p-4 bg-rose-wash rounded-card border border-eviction-red/20 text-sm text-eviction-red">
          {error}
        </div>
      )}

      {step === 1 && (
        <Step1Property
          data={formData}
          onChange={updateData}
          onNext={() => setStep(2)}
        />
      )}
      {step === 2 && (
        <Step2Ratings
          data={formData}
          onChange={updateData}
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}
      {step === 3 && (
        <Step3Text
          data={formData}
          onChange={updateData}
          onNext={() => setStep(4)}
          onBack={() => setStep(2)}
        />
      )}
      {step === 4 && (
        <Step4Verify
          data={formData}
          onChange={updateData}
          onSubmit={submitReview}
          onBack={() => setStep(3)}
          loading={loading}
        />
      )}
    </div>
  );
}

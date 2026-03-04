'use client';

import { useRef, useState } from 'react';
import { ShieldCheck, FileCheck, Upload, X } from 'lucide-react';
import Button from '@/components/ui/Button';
import type { ReviewFormData } from '@/types/app';

interface Step4VerifyProps {
  data: ReviewFormData;
  onChange: (updates: Partial<ReviewFormData>) => void;
  onSubmit: () => void;
  onBack: () => void;
  loading?: boolean;
}

export default function Step4Verify({ data, onChange, onSubmit, onBack, loading = false }: Step4VerifyProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  function handleFile(file: File | null) {
    if (file && (file.type === 'application/pdf' || file.type.startsWith('image/'))) {
      onChange({ leaseDoc: file });
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading text-h3 text-slate-dark mb-1">Verify your tenancy</h2>
        <p className="text-sm text-haze">Optional — but verified reviews show higher in search and carry more weight</p>
      </div>

      {/* Why verify */}
      <div className="bg-mint-wash rounded-card p-4 border border-verified-green/20">
        <div className="flex items-start gap-3">
          <ShieldCheck className="size-5 text-verified-green shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-heading font-semibold text-slate-dark mb-1">How verification works</p>
            <ul className="space-y-1">
              {[
                'Upload a redacted page of your lease showing only the address and dates',
                'We extract only the address and move-in date — nothing else',
                'The document is permanently deleted after verification',
                'Your review gets a "Verified Tenant" badge',
              ].map((item, i) => (
                <li key={i} className="text-sm text-storm flex items-start gap-2">
                  <span className="text-verified-green mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Upload zone */}
      {!data.leaseDoc ? (
        <div
          className={`border-2 border-dashed rounded-card p-8 text-center cursor-pointer transition-colors ${
            dragOver ? 'border-radar-blue bg-sky-wash' : 'border-mist hover:border-radar-blue hover:bg-sky-wash/50'
          }`}
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0] ?? null); }}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,image/*"
            className="sr-only"
            onChange={e => handleFile(e.target.files?.[0] ?? null)}
          />
          <Upload className="size-10 text-haze mx-auto mb-3" />
          <p className="text-body text-storm font-heading font-medium">
            Drop lease page here or <span className="text-radar-blue">browse</span>
          </p>
          <p className="text-sm text-haze mt-1">PDF or image — redact your name and signature first</p>
        </div>
      ) : (
        <div className="flex items-center gap-3 bg-mint-wash rounded-card p-4 border border-verified-green/20">
          <FileCheck className="size-5 text-verified-green shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-heading font-semibold text-slate-dark">{data.leaseDoc.name}</p>
            <p className="text-xs text-haze">{(data.leaseDoc.size / 1024).toFixed(0)} KB</p>
          </div>
          <button
            type="button"
            onClick={() => onChange({ leaseDoc: undefined })}
            className="text-haze hover:text-storm transition-colors"
            aria-label="Remove document"
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      {/* Skip option */}
      <p className="text-center text-sm text-haze">
        Prefer not to verify?{' '}
        <button
          type="button"
          onClick={() => { onChange({ leaseDoc: undefined }); onSubmit(); }}
          className="text-radar-blue hover:text-deep-radar font-semibold transition-colors"
          disabled={loading}
        >
          Submit without verification
        </button>
      </p>

      <div className="flex justify-between">
        <Button variant="secondary" onClick={onBack} disabled={loading}>Back</Button>
        <Button variant="primary" onClick={onSubmit} loading={loading}>
          Submit Review
        </Button>
      </div>
    </div>
  );
}

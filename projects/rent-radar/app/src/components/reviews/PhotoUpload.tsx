'use client';

import { useRef, useState } from 'react';
import { Camera, X, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PhotoUploadProps {
  photos: File[];
  onChange: (photos: File[]) => void;
  maxPhotos?: number;
  error?: string;
}

export default function PhotoUpload({ photos, onChange, maxPhotos = 6, error }: PhotoUploadProps) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const previews = photos.map(f => URL.createObjectURL(f));

  function handleFiles(files: FileList | null) {
    if (!files) return;
    const newFiles = Array.from(files).filter(f => f.type.startsWith('image/'));
    const combined = [...photos, ...newFiles].slice(0, maxPhotos);
    onChange(combined);
  }

  function removePhoto(index: number) {
    const next = [...photos];
    next.splice(index, 1);
    onChange(next);
  }

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-heading font-semibold text-slate-dark">
        Photos <span className="text-haze font-normal">(optional, up to {maxPhotos})</span>
      </label>

      {/* Upload zone */}
      {photos.length < maxPhotos && (
        <div
          className={cn(
            'border-2 border-dashed rounded-card p-6 text-center cursor-pointer transition-colors',
            dragOver ? 'border-radar-blue bg-sky-wash' : 'border-mist hover:border-radar-blue hover:bg-sky-wash/50'
          )}
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={e => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={e => handleFiles(e.target.files)}
          />
          <Upload className="size-8 text-haze mx-auto mb-2" />
          <p className="text-body text-storm">Drop photos here or <span className="text-radar-blue font-semibold">browse</span></p>
          <p className="text-sm text-haze mt-1">JPG, PNG, WEBP — max 10MB each</p>
        </div>
      )}

      {/* Photo previews */}
      {previews.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {previews.map((src, i) => (
            <div key={i} className="relative">
              <img
                src={src}
                alt={`Upload ${i + 1}`}
                className="h-20 w-20 object-cover rounded-card border border-mist"
              />
              <button
                type="button"
                onClick={() => removePhoto(i)}
                className="absolute -top-2 -right-2 bg-eviction-red text-white rounded-full p-0.5 hover:bg-red-700 transition-colors"
                aria-label={`Remove photo ${i + 1}`}
              >
                <X className="size-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-sm text-eviction-red">{error}</p>}
    </div>
  );
}

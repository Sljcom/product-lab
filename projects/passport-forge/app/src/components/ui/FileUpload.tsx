"use client";

import { useCallback, useState } from "react";
import NextImage from "next/image";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import clsx from "clsx";

interface FileUploadProps {
  label?: string;
  accept?: string;
  maxFiles?: number;
  files: File[];
  onChange: (files: File[]) => void;
  error?: string;
  previews?: string[];
}

function FileUpload({
  label,
  accept = "image/jpeg,image/png,image/webp",
  maxFiles = 5,
  files,
  onChange,
  error,
  previews = [],
}: FileUploadProps) {
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const droppedFiles = Array.from(e.dataTransfer.files);
      const newFiles = [...files, ...droppedFiles].slice(0, maxFiles);
      onChange(newFiles);
    },
    [files, maxFiles, onChange],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = Array.from(e.target.files ?? []);
      const newFiles = [...files, ...selected].slice(0, maxFiles);
      onChange(newFiles);
    },
    [files, maxFiles, onChange],
  );

  const removeFile = useCallback(
    (index: number) => {
      onChange(files.filter((_, i) => i !== index));
    },
    [files, onChange],
  );

  return (
    <div className="w-full">
      {label && (
        <p className="block text-sm font-medium text-charcoal mb-1.5">{label}</p>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={clsx(
          "border-2 border-dashed rounded-card p-6 text-center transition-colors",
          dragOver ? "border-forge-teal bg-forge-teal-light" : "border-cloud hover:border-forge-teal",
          files.length >= maxFiles && "opacity-50 pointer-events-none",
        )}
      >
        <Upload className="h-8 w-8 text-slate mx-auto mb-2" />
        <p className="text-sm text-charcoal">
          Drag & drop files here, or{" "}
          <label className="text-forge-blue cursor-pointer hover:underline">
            browse
            <input
              type="file"
              accept={accept}
              multiple
              className="hidden"
              onChange={handleChange}
              disabled={files.length >= maxFiles}
            />
          </label>
        </p>
        <p className="text-xs text-slate mt-1">
          Up to {maxFiles} images (JPEG, PNG, WebP)
        </p>
      </div>

      {(files.length > 0 || previews.length > 0) && (
        <div className="mt-3 flex flex-wrap gap-2">
          {previews.map((url, i) => (
            <div key={`preview-${i}`} className="relative group h-20 w-20">
              <NextImage
                src={url}
                alt={`Upload ${i + 1}`}
                fill
                sizes="80px"
                className="object-cover rounded-button border border-cloud"
              />
            </div>
          ))}
          {files.map((file, i) => (
            <div key={`file-${i}`} className="relative group">
              <div className="h-20 w-20 rounded-button border border-cloud bg-mist flex items-center justify-center">
                <ImageIcon className="h-6 w-6 text-slate" />
              </div>
              <button
                onClick={() => removeFile(i)}
                className="absolute -top-1.5 -right-1.5 bg-white border border-cloud rounded-full p-0.5 shadow-card opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-3 w-3 text-error" />
              </button>
              <p className="text-[10px] text-slate mt-0.5 truncate w-20">{file.name}</p>
            </div>
          ))}
        </div>
      )}

      {error && <p className="mt-1.5 text-sm text-error">{error}</p>}
    </div>
  );
}

export default FileUpload;

import { useRef, useState, useCallback } from "react";
import { ImagePlus, Upload } from "lucide-react";
import clsx from "clsx";

interface UploadZoneProps {
  onFile: (file: File) => void;
  disabled?: boolean;
}

export function UploadZone({ onFile, disabled = false }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (disabled) return;
      onFile(file);
    },
    [onFile, disabled]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
      // Reset input so same file can be re-uploaded
      if (inputRef.current) inputRef.current.value = "";
    },
    [handleFile]
  );

  return (
    <div
      onClick={() => !disabled && inputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      className={clsx(
        "relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed",
        "cursor-pointer transition-all duration-300 select-none",
        "px-8 py-16 text-center",
        isDragging
          ? "border-coral-500 bg-coral-500/5 scale-[1.01]"
          : "border-plum-100 bg-plum-50/30 hover:border-plum-300 hover:bg-plum-50/60",
        disabled && "pointer-events-none opacity-60"
      )}
      role="button"
      tabIndex={0}
      aria-label="Upload image"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
        className="sr-only"
        onChange={handleChange}
        disabled={disabled}
      />

      <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-plum-50 text-plum-800">
        {isDragging ? (
          <ImagePlus size={28} strokeWidth={1.5} />
        ) : (
          <Upload size={28} strokeWidth={1.5} />
        )}
      </div>

      <p className="text-lg font-medium text-obsidian">
        {isDragging ? "Drop it here" : "Drop your logo or photo"}
      </p>
      <p className="mt-1 text-sm text-ash">
        PNG, JPG, WebP, SVG — up to 10MB
      </p>
      <p className="mt-3 text-xs text-plum-400">
        or click to browse files
      </p>
    </div>
  );
}

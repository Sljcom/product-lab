import { Upload, Image } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { extractColorsFromFile } from "@/lib/extraction";

interface PhotoUploadProps {
  colorCount: number;
  onExtract: (colors: string[]) => void;
}

function PhotoUpload({ colorCount, onExtract }: PhotoUploadProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) return;

    if (preview) URL.revokeObjectURL(preview);
    const url = URL.createObjectURL(file);
    setPreview(url);
    setIsExtracting(true);

    try {
      const colors = await extractColorsFromFile(file, colorCount);
      if (colors.length > 0) {
        onExtract(colors);
      }
    } catch {
      // Extraction failed silently
    } finally {
      setIsExtracting(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      void handleFile(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void handleFile(file);
    }
  };

  return (
    <div className="space-y-3">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => fileRef.current?.click()}
        className="flex cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border p-6 transition-colors hover:border-accent hover:bg-accent-light/50"
      >
        {preview ? (
          <div className="relative w-full max-w-xs">
            <img
              src={preview}
              alt="Uploaded photo"
              className="w-full rounded-lg object-cover"
            />
            {isExtracting && (
              <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/30">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="rounded-xl bg-surface-elevated p-3">
              <Image className="h-8 w-8 text-text-muted" strokeWidth={1.5} />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-text-primary">
                Drop a photo or click to upload
              </p>
              <p className="mt-1 text-xs text-text-muted">
                PNG, JPG, WebP up to 10MB
              </p>
            </div>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated"
            >
              <Upload className="h-4 w-4" strokeWidth={1.5} />
              Choose file
            </button>
          </>
        )}
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}

export default PhotoUpload;

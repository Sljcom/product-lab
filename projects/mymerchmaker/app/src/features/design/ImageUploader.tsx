"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import {
  Upload,
  ImageIcon,
  RefreshCw,
  Trash2,
  CheckCircle,
  AlertCircle,
  FileImage,
  Eraser,
  Loader2,
  Undo2,
  Crop,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ImageCropper } from "./ImageCropper";
import { ImageQualityIndicator } from "./ImageQualityIndicator";
import { useDesign } from "./useDesign";
import { useDesignHistory } from "./useDesignHistory";
import { useAnnounce } from "@/components/AriaLiveAnnouncer";
import { toast } from "@/lib/useToast";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/svg+xml"];
const ACCEPTED_EXTENSIONS = "JPG, PNG, SVG";

interface FileInfo {
  name: string;
  size: number;
  type: string;
  previewUrl: string;
  width: number;
  height: number;
}

interface ImageUploaderProps {
  onImageSelect: (file: File, previewUrl: string) => void;
  disabled?: boolean;
  productTitle?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getImageDimensions(url: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => resolve({ width: 0, height: 0 });
    img.src = url;
  });
}

export function ImageUploader({ onImageSelect, disabled, productTitle }: ImageUploaderProps) {
  const [dragOver, setDragOver] = useState(false);
  const [fileInfo, setFileInfo] = useState<FileInfo | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [bgRemovalLoading, setBgRemovalLoading] = useState(false);
  const [bgRemoved, setBgRemoved] = useState(false);
  const [originalPreviewUrl, setOriginalPreviewUrl] = useState<string | null>(null);
  const [cropperOpen, setCropperOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const originalImageUrl = useDesign((s) => s.originalImageUrl);
  const setDesignImage = useDesign((s) => s.setDesignImage);
  const addHistoryEntry = useDesignHistory((s) => s.addEntry);
  const { announce } = useAnnounce();

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      if (fileInfo?.previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(fileInfo.previewUrl);
      }
    };
  }, [fileInfo]);

  const validateFile = useCallback((file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return `Unsupported format. Please use ${ACCEPTED_EXTENSIONS}.`;
    }
    if (file.size > MAX_FILE_SIZE) {
      return `File too large (${formatFileSize(file.size)}). Maximum is 10MB.`;
    }
    return null;
  }, []);

  const processFile = useCallback(
    async (file: File) => {
      setValidationError(null);
      setBgRemoved(false);
      setOriginalPreviewUrl(null);

      const error = validateFile(file);
      if (error) {
        setValidationError(error);
        announce(error, "assertive");
        return;
      }

      const url = URL.createObjectURL(file);

      // Simulate upload progress for visual feedback
      setUploadProgress(0);
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev === null) return null;
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + Math.random() * 20;
        });
      }, 100);

      // Get image dimensions
      const dims = await getImageDimensions(url);

      setFileInfo({
        name: file.name,
        size: file.size,
        type: file.type,
        previewUrl: url,
        width: dims.width,
        height: dims.height,
      });

      // Complete progress and call parent
      clearInterval(progressInterval);
      setUploadProgress(100);

      onImageSelect(file, url);
      announce(`Image uploaded: ${file.name}. Design applied to product.`);

      // Clear progress after animation completes
      setTimeout(() => setUploadProgress(null), 600);
    },
    [onImageSelect, validateFile, announce]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    // Reset input so same file can be re-selected
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleReplace = () => {
    inputRef.current?.click();
  };

  const handleRemove = () => {
    if (fileInfo?.previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(fileInfo.previewUrl);
    }
    setFileInfo(null);
    setUploadProgress(null);
    setValidationError(null);
    setBgRemoved(false);
    setOriginalPreviewUrl(null);
  };

  const handleRemoveBackground = async () => {
    if (!originalImageUrl || bgRemovalLoading) return;

    setBgRemovalLoading(true);
    announce("Removing image background. This may take a moment.");

    try {
      const res = await fetch("/api/ai/remove-bg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image_url: originalImageUrl }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? "Background removal failed");
      }

      const data = (await res.json()) as { image_url: string };

      // Save original preview URL so user can restore it
      if (fileInfo) {
        setOriginalPreviewUrl(fileInfo.previewUrl);
        setFileInfo({ ...fileInfo, previewUrl: data.image_url });
      }

      // Update design image in store
      setDesignImage(data.image_url, false);
      setBgRemoved(true);
      window.dispatchEvent(new CustomEvent("ai-usage-changed"));

      // Save to design history
      addHistoryEntry({
        imageUrl: data.image_url,
        thumbnailUrl: data.image_url,
        label: "Background removed",
        isAiGenerated: false,
        aiPrompt: null,
        aiStyle: null,
      });

      toast.success("Background removed successfully");
      announce("Background removed successfully. Transparent background applied.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Background removal failed";
      toast.error(message);
      announce(`Background removal failed: ${message}`, "assertive");
    } finally {
      setBgRemovalLoading(false);
    }
  };

  const handleRestoreOriginal = () => {
    if (!originalPreviewUrl || !fileInfo) return;

    setDesignImage(originalPreviewUrl, false);
    setFileInfo({ ...fileInfo, previewUrl: originalPreviewUrl });
    setBgRemoved(false);
    setOriginalPreviewUrl(null);
    toast.info("Original image restored");
    announce("Original image restored.");
  };

  const handleCropApply = useCallback(
    (croppedDataUrl: string) => {
      setCropperOpen(false);

      // Update the design image with the cropped version
      setDesignImage(croppedDataUrl, false);

      // Update file info preview to show the cropped version
      if (fileInfo) {
        // Get cropped image dimensions
        const img = new window.Image();
        img.onload = () => {
          setFileInfo((prev) =>
            prev
              ? { ...prev, previewUrl: croppedDataUrl, width: img.naturalWidth, height: img.naturalHeight }
              : null
          );
        };
        img.src = croppedDataUrl;
      }

      // Save to design history
      addHistoryEntry({
        imageUrl: croppedDataUrl,
        thumbnailUrl: croppedDataUrl,
        label: "Cropped image",
        isAiGenerated: false,
        aiPrompt: null,
        aiStyle: null,
      });

      toast.success("Image cropped successfully");
      announce("Image cropped and applied to product.");
    },
    [fileInfo, setDesignImage, addHistoryEntry, announce]
  );

  // If an image has been uploaded, show preview state
  if (fileInfo) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
      >
        {/* Image preview */}
        <div className="relative aspect-video bg-gray-50 dark:bg-gray-900">
          <Image
            src={fileInfo.previewUrl}
            alt={fileInfo.name}
            fill
            className="object-contain p-2"
            sizes="(max-width: 640px) 100vw, 400px"
          />

          {/* Upload progress overlay */}
          <AnimatePresence>
            {uploadProgress !== null && uploadProgress < 100 && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm dark:bg-gray-900/70"
              >
                <UploadProgressRing progress={uploadProgress} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success checkmark */}
          <AnimatePresence>
            {uploadProgress === 100 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute right-3 top-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 shadow-md">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* File info bar */}
        <div className="flex items-center gap-3 border-t border-gray-100 px-4 py-3 dark:border-gray-700">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-950">
            <FileImage className="h-4 w-4 text-brand-600" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">{fileInfo.name}</p>
            <p className="text-xs text-gray-400">
              {formatFileSize(fileInfo.size)}
              {fileInfo.width > 0 && (
                <span className="ml-1.5">
                  &middot; {fileInfo.width} &times; {fileInfo.height}px
                </span>
              )}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={handleReplace}
              disabled={disabled}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 disabled:opacity-50 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-100"
              title="Replace image"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Replace
            </button>
            <button
              onClick={handleRemove}
              disabled={disabled}
              className="flex items-center justify-center rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-50 dark:hover:bg-red-950"
              title="Remove image"
              aria-label="Remove image"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Image quality indicator */}
        {fileInfo.width > 0 && (
          <div className="border-t border-gray-100 px-4 py-3 dark:border-gray-700">
            <ImageQualityIndicator
              imageWidth={fileInfo.width}
              imageHeight={fileInfo.height}
              productTitle={productTitle}
            />
          </div>
        )}

        {/* Crop Action */}
        <div className="border-t border-gray-100 px-4 py-3 dark:border-gray-700">
          <button
            onClick={() => setCropperOpen(true)}
            disabled={disabled || bgRemovalLoading}
            className="group flex w-full items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left transition-all hover:border-brand-300 hover:bg-brand-50/30 hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-brand-700 dark:hover:bg-brand-950/30"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 transition-colors group-hover:bg-brand-100 dark:bg-gray-700 dark:group-hover:bg-brand-900">
              <Crop className="h-4 w-4 text-gray-500 group-hover:text-brand-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900 dark:text-gray-300 dark:group-hover:text-gray-100">
                Crop Image
              </p>
              <p className="text-[11px] text-gray-400">
                Select a region to keep, remove unwanted edges
              </p>
            </div>
          </button>
        </div>

        {/* Background Removal Action */}
        <div className="border-t border-gray-100 px-4 py-3 dark:border-gray-700">
          {!bgRemoved ? (
            <button
              onClick={handleRemoveBackground}
              disabled={disabled || bgRemovalLoading || !originalImageUrl}
              className={clsx(
                "group flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-all",
                bgRemovalLoading
                  ? "border-brand-200 bg-brand-50/50 dark:border-brand-800 dark:bg-brand-950/50"
                  : originalImageUrl
                    ? "border-gray-200 bg-white hover:border-brand-300 hover:bg-brand-50/30 hover:shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:hover:border-brand-700 dark:hover:bg-brand-950/30"
                    : "cursor-not-allowed border-gray-100 bg-gray-50 opacity-60 dark:border-gray-700 dark:bg-gray-800"
              )}
            >
              <div
                className={clsx(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                  bgRemovalLoading
                    ? "bg-brand-100 dark:bg-brand-900"
                    : "bg-gray-100 group-hover:bg-brand-100 dark:bg-gray-700 dark:group-hover:bg-brand-900"
                )}
              >
                {bgRemovalLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-brand-600" />
                ) : (
                  <Eraser className="h-4 w-4 text-gray-500 group-hover:text-brand-600" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900 dark:text-gray-300 dark:group-hover:text-gray-100">
                  {bgRemovalLoading ? "Removing background..." : "Remove Background"}
                </p>
                <p className="text-[11px] text-gray-400">
                  {bgRemovalLoading
                    ? "AI is processing your image"
                    : originalImageUrl
                      ? "Isolate your design from its background"
                      : "Upload is still processing..."}
                </p>
              </div>
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 dark:border-green-800 dark:bg-green-950"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-green-800 dark:text-green-200">Background removed</p>
                <p className="text-[11px] text-green-600 dark:text-green-400">Transparent background applied</p>
              </div>
              <button
                onClick={handleRestoreOriginal}
                className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-green-700 transition-colors hover:bg-green-100 dark:text-green-300 dark:hover:bg-green-900"
                title="Restore original image"
              >
                <Undo2 className="h-3 w-3" />
                Restore
              </button>
            </motion.div>
          )}
        </div>

        {/* Tip */}
        <div className="border-t border-gray-100 bg-gray-50/50 px-4 py-2 dark:border-gray-700 dark:bg-gray-800/50">
          <p className="text-[11px] text-gray-400">
            {bgRemoved ? (
              <>Background removed. Switch to <strong>Style Transfer</strong> to apply AI art styles.</>
            ) : (
              <>Image applied to product. Try <strong>Crop</strong>, <strong>Remove Background</strong>, or switch to <strong>Style Transfer</strong>.</>
            )}
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/svg+xml"
          className="hidden"
          onChange={handleChange}
        />

        {/* Crop modal */}
        <ImageCropper
          imageUrl={fileInfo.previewUrl}
          open={cropperOpen}
          onClose={() => setCropperOpen(false)}
          onCrop={handleCropApply}
        />
      </motion.div>
    );
  }

  // Default: drop zone state
  return (
    <div className="flex flex-col gap-2">
      <motion.div
        className={clsx(
          "relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border-2 border-dashed p-8 transition-colors",
          dragOver
            ? "border-brand-500 bg-brand-50/80 dark:bg-brand-950/80"
            : "border-gray-300 bg-gray-50 hover:border-brand-300 hover:bg-brand-50/30 dark:border-gray-600 dark:bg-gray-800 dark:hover:border-brand-700 dark:hover:bg-brand-950/30",
          disabled && "cursor-not-allowed opacity-50"
        )}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={disabled ? undefined : handleDrop}
        animate={dragOver ? { scale: 1.01 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {/* Animated background glow when dragging */}
        <AnimatePresence>
          {dragOver && (
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-xl bg-brand-100/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              aria-hidden="true"
            />
          )}
        </AnimatePresence>

        <div className="relative z-10 text-center">
          <motion.div
            animate={dragOver ? { y: -4, scale: 1.1 } : { y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {dragOver ? (
              <Upload className="mx-auto h-10 w-10 text-brand-500" strokeWidth={1.5} />
            ) : (
              <ImageIcon className="mx-auto h-10 w-10 text-gray-400" strokeWidth={1.5} />
            )}
          </motion.div>

          <p className="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300">
            {dragOver ? "Drop your image here" : "Drag & drop your image here"}
          </p>
          <p className="mt-1 text-xs text-gray-500">
            {ACCEPTED_EXTENSIONS} up to 10MB
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          className="relative z-10"
        >
          <Upload className="mr-1.5 h-3.5 w-3.5" />
          Choose File
        </Button>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/svg+xml"
          className="hidden"
          onChange={handleChange}
        />
      </motion.div>

      {/* Validation error */}
      <AnimatePresence>
        {validationError && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {validationError}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface UploadProgressRingProps {
  progress: number;
}

function UploadProgressRing({ progress }: UploadProgressRingProps) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-16 w-16">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
          {/* Background circle */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-gray-200 dark:text-gray-700"
          />
          {/* Progress arc */}
          <motion.circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className="text-brand-600"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Upload className="h-5 w-5 text-brand-600" />
        </div>
      </div>
      <p className="text-xs font-medium text-gray-500">Processing...</p>
    </div>
  );
}

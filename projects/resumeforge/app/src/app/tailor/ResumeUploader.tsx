"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import clsx from "clsx";
import Button from "@/components/ui/Button";
import Textarea from "@/components/ui/Textarea";
import Spinner from "@/components/ui/Spinner";
import { ACCEPTED_FILE_TYPES, MAX_FILE_SIZE } from "@/types/resume";

interface ResumeUploaderProps {
  onParsed: (text: string) => void;
  parseResume: (formData: FormData) => Promise<unknown>;
  isLoading: boolean;
}

function ResumeUploader({ onParsed, parseResume, isLoading }: ResumeUploaderProps) {
  const [mode, setMode] = useState<"upload" | "paste">("upload");
  const [pasteText, setPasteText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      if (file.size > MAX_FILE_SIZE) {
        setError("File is too large. Maximum size is 5MB.");
        return;
      }

      setError(null);
      const formData = new FormData();
      formData.append("file", file);
      await parseResume(formData);
    },
    [parseResume]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_FILE_TYPES,
    maxFiles: 1,
    disabled: isLoading,
  });

  const handlePasteSubmit = () => {
    if (pasteText.trim().length < 50) {
      setError("Please paste at least 50 characters of resume text.");
      return;
    }
    setError(null);
    onParsed(pasteText.trim());
  };

  return (
    <div>
      <div className="mb-4 flex items-center gap-4">
        <h2 className="text-lg font-semibold text-gray-900">1. Upload Your Resume</h2>
        <div className="flex rounded-lg border border-gray-200">
          <button
            className={clsx(
              "px-3 py-1 text-sm font-medium transition-colors",
              mode === "upload"
                ? "bg-primary text-white"
                : "text-gray-600 hover:bg-gray-50"
            )}
            onClick={() => setMode("upload")}
          >
            Upload File
          </button>
          <button
            className={clsx(
              "px-3 py-1 text-sm font-medium transition-colors",
              mode === "paste"
                ? "bg-primary text-white"
                : "text-gray-600 hover:bg-gray-50"
            )}
            onClick={() => setMode("paste")}
          >
            Paste Text
          </button>
        </div>
      </div>

      {mode === "upload" ? (
        <div
          {...getRootProps()}
          className={clsx(
            "cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors",
            isDragActive
              ? "border-primary bg-primary-light"
              : "border-gray-300 hover:border-primary hover:bg-blue-50",
            isLoading && "pointer-events-none opacity-50"
          )}
        >
          <input {...getInputProps()} />
          {isLoading ? (
            <div className="flex flex-col items-center gap-2">
              <Spinner />
              <p className="text-sm text-gray-500">Parsing your resume...</p>
            </div>
          ) : isDragActive ? (
            <p className="text-sm font-medium text-primary">Drop your resume here</p>
          ) : (
            <div>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <svg
                  className="h-6 w-6 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-gray-700">
                Drag & drop your resume here, or click to browse
              </p>
              <p className="mt-1 text-xs text-gray-400">PDF or DOCX, up to 5MB</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <Textarea
            placeholder="Paste your full resume text here..."
            rows={10}
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            disabled={isLoading}
          />
          <Button
            onClick={handlePasteSubmit}
            disabled={pasteText.trim().length < 50}
            loading={isLoading}
          >
            Use This Resume
          </Button>
        </div>
      )}

      {error && <p className="mt-2 text-sm text-danger">{error}</p>}
    </div>
  );
}

export default ResumeUploader;

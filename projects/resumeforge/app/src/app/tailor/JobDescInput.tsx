"use client";

import { useState } from "react";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { MAX_JD_LENGTH } from "@/types/resume";

interface JobDescInputProps {
  onSubmit: (jd: string) => void;
  extractedKeywords: string[];
  disabled: boolean;
}

function JobDescInput({ onSubmit, extractedKeywords, disabled }: JobDescInputProps) {
  const [jdText, setJdText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    if (jdText.trim().length < 50) {
      setError("Please paste at least 50 characters of the job description.");
      return;
    }
    if (jdText.length > MAX_JD_LENGTH) {
      setError(`Job description cannot exceed ${MAX_JD_LENGTH} characters.`);
      return;
    }
    setError(null);
    onSubmit(jdText.trim());
  };

  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        2. Paste the Job Description
      </h2>
      <Textarea
        placeholder="Paste the full job description here..."
        rows={8}
        value={jdText}
        onChange={(e) => setJdText(e.target.value)}
        disabled={disabled}
      />
      <div className="mt-2 flex items-center justify-between">
        <p className="text-xs text-gray-400">
          {jdText.length.toLocaleString()} / {MAX_JD_LENGTH.toLocaleString()} characters
        </p>
        <Button onClick={handleSubmit} disabled={disabled || jdText.trim().length < 50}>
          Analyze Keywords
        </Button>
      </div>
      {error && <p className="mt-2 text-sm text-danger">{error}</p>}

      {extractedKeywords.length > 0 && (
        <div className="mt-4">
          <p className="mb-2 text-sm font-medium text-gray-700">
            Extracted Keywords ({extractedKeywords.length})
          </p>
          <div className="flex flex-wrap gap-1.5">
            {extractedKeywords.map((kw) => (
              <Badge key={kw} variant="info">
                {kw}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default JobDescInput;

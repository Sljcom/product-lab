"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { RESUME_TEMPLATES, type ResumeTemplate } from "@/types/resume";
import clsx from "clsx";

interface DownloadButtonsProps {
  tailoredText: string;
  disabled: boolean;
}

function DownloadButtons({ tailoredText, disabled }: DownloadButtonsProps) {
  const [selectedTemplate, setSelectedTemplate] = useState("classic");
  const [downloading, setDownloading] = useState<"pdf" | "docx" | null>(null);

  const handleDownload = async (format: "pdf" | "docx") => {
    setDownloading(format);
    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tailoredText,
          template: selectedTemplate,
          format,
        }),
      });

      if (!res.ok) throw new Error("Download failed");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tailored-resume.${format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Toast would handle this in production
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-500">
        Download
      </h3>

      <div className="mb-4">
        <p className="mb-2 text-sm text-gray-600">Choose a template:</p>
        <div className="flex gap-3">
          {RESUME_TEMPLATES.map((tmpl: ResumeTemplate) => (
            <button
              key={tmpl.id}
              onClick={() => setSelectedTemplate(tmpl.id)}
              className={clsx(
                "rounded-lg border-2 px-4 py-2 text-sm font-medium transition-colors",
                selectedTemplate === tmpl.id
                  ? "border-primary bg-primary-light text-primary"
                  : "border-gray-200 text-gray-600 hover:border-gray-300"
              )}
            >
              {tmpl.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={() => handleDownload("pdf")}
          disabled={disabled}
          loading={downloading === "pdf"}
        >
          Download PDF
        </Button>
        <Button
          variant="outline"
          onClick={() => handleDownload("docx")}
          disabled={disabled}
          loading={downloading === "docx"}
        >
          Download DOCX
        </Button>
      </div>
    </div>
  );
}

export default DownloadButtons;

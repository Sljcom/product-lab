import { Copy, Check, Download } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import type { Color } from "@/types/palette";
import type { ExportFormat } from "@/types/palette";
import { exportPalette } from "@/lib/export";

interface ExportPanelProps {
  colors: Color[];
}

const FORMATS: { value: ExportFormat; label: string }[] = [
  { value: "css", label: "CSS" },
  { value: "tailwind", label: "Tailwind" },
  { value: "scss", label: "SCSS" },
  { value: "json", label: "JSON" },
];

function ExportPanel({ colors }: ExportPanelProps) {
  const [format, setFormat] = useState<ExportFormat>("css");
  const [copied, setCopied] = useState(false);

  const result = exportPalette(colors, { format });

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(result.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const downloadFile = () => {
    const blob = new Blob([result.content], { type: result.mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = result.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-text-primary">Export</h3>

      <div className="flex gap-1 rounded-lg border border-border bg-surface-elevated p-0.5">
        {FORMATS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFormat(f.value)}
            className={clsx(
              "flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
              format === f.value
                ? "bg-surface text-text-primary shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="relative">
        <pre className="overflow-x-auto rounded-lg border border-border bg-surface-elevated p-3 font-mono text-xs text-text-primary leading-relaxed">
          {result.content}
        </pre>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => void copyToClipboard()}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" strokeWidth={1.5} />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" strokeWidth={1.5} />
              Copy
            </>
          )}
        </button>
        <button
          onClick={downloadFile}
          className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated"
        >
          <Download className="h-4 w-4" strokeWidth={1.5} />
          Download
        </button>
      </div>
    </div>
  );
}

export default ExportPanel;

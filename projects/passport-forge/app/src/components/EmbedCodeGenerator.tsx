"use client";

import { useState, useCallback, useMemo } from "react";
import { Code2, Copy, Check, Eye, Monitor, Smartphone } from "lucide-react";
import clsx from "clsx";
import Button from "@/components/ui/Button";

interface EmbedCodeGeneratorProps {
  productId: string;
  productName: string;
}

type EmbedTheme = "light" | "dark";
type EmbedSize = "compact" | "standard" | "full";

interface EmbedSection {
  key: string;
  label: string;
  enabled: boolean;
}

const SIZE_CONFIG: Record<EmbedSize, { width: string; height: string; label: string }> = {
  compact: { width: "360", height: "320", label: "Compact" },
  standard: { width: "480", height: "440", label: "Standard" },
  full: { width: "560", height: "560", label: "Full" },
};

export default function EmbedCodeGenerator({ productId, productName }: EmbedCodeGeneratorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<EmbedTheme>("light");
  const [size, setSize] = useState<EmbedSize>("standard");
  const [copied, setCopied] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const [sections, setSections] = useState<EmbedSection[]>([
    { key: "materials", label: "Materials", enabled: true },
    { key: "origin", label: "Origin", enabled: true },
    { key: "care", label: "Care", enabled: true },
    { key: "sustainability", label: "Sustainability", enabled: true },
  ]);

  const baseUrl = typeof window !== "undefined"
    ? window.location.origin
    : (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000");

  const enabledSections = sections.filter((s) => s.enabled).map((s) => s.key).join(",");
  const { width, height } = SIZE_CONFIG[size];

  const embedUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (theme !== "light") params.set("theme", theme);
    if (enabledSections !== "materials,origin,care,sustainability") {
      params.set("sections", enabledSections);
    }
    const qs = params.toString();
    return `${baseUrl}/embed/${productId}${qs ? `?${qs}` : ""}`;
  }, [baseUrl, productId, theme, enabledSections]);

  const iframeCode = useMemo(() => {
    return `<iframe src="${embedUrl}" width="${width}" height="${height}" style="border:none;border-radius:12px;overflow:hidden;" title="Digital Product Passport — ${productName}" loading="lazy" allow="clipboard-write"></iframe>`;
  }, [embedUrl, width, height, productName]);

  const toggleSection = useCallback((key: string) => {
    setSections((prev) =>
      prev.map((s) => (s.key === key ? { ...s, enabled: !s.enabled } : s))
    );
  }, []);

  const copyToClipboard = useCallback(async () => {
    await navigator.clipboard.writeText(iframeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [iframeCode]);

  if (!isOpen) {
    return (
      <Button variant="secondary" size="sm" onClick={() => setIsOpen(true)}>
        <Code2 className="h-4 w-4" />
        Embed
      </Button>
    );
  }

  return (
    <div className="border border-cloud rounded-card bg-white p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-ink flex items-center gap-2">
          <Code2 className="h-4 w-4 text-forge-teal" />
          Embed Passport Widget
        </h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-xs text-slate hover:text-ink transition-colors"
        >
          Close
        </button>
      </div>

      <p className="text-xs text-slate">
        Embed a compact version of this product passport on your website, Shopify store, or any webpage.
      </p>

      {/* Config controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Theme */}
        <div>
          <label className="text-[11px] font-medium text-charcoal uppercase tracking-wide block mb-1.5">
            Theme
          </label>
          <div className="flex gap-1">
            {(["light", "dark"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={clsx(
                  "flex-1 px-2.5 py-1.5 text-xs rounded-button capitalize transition-colors",
                  theme === t
                    ? "bg-forge-blue text-white"
                    : "bg-mist text-charcoal hover:bg-cloud"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Size */}
        <div>
          <label className="text-[11px] font-medium text-charcoal uppercase tracking-wide block mb-1.5">
            Size
          </label>
          <div className="flex gap-1">
            {(["compact", "standard", "full"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={clsx(
                  "flex-1 px-2 py-1.5 text-xs rounded-button capitalize transition-colors",
                  size === s
                    ? "bg-forge-blue text-white"
                    : "bg-mist text-charcoal hover:bg-cloud"
                )}
              >
                {SIZE_CONFIG[s].label}
              </button>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div>
          <label className="text-[11px] font-medium text-charcoal uppercase tracking-wide block mb-1.5">
            Sections
          </label>
          <div className="flex flex-wrap gap-1">
            {sections.map((s) => (
              <button
                key={s.key}
                onClick={() => toggleSection(s.key)}
                className={clsx(
                  "px-2 py-1 text-[10px] rounded-full transition-colors",
                  s.enabled
                    ? "bg-forge-blue text-white"
                    : "bg-mist text-slate hover:bg-cloud"
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live preview */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-medium text-charcoal uppercase tracking-wide flex items-center gap-1">
            <Eye className="h-3 w-3" />
            Preview
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setPreviewDevice("desktop")}
              className={clsx(
                "p-1 rounded transition-colors",
                previewDevice === "desktop" ? "text-forge-blue" : "text-slate hover:text-charcoal"
              )}
              aria-label="Desktop preview"
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setPreviewDevice("mobile")}
              className={clsx(
                "p-1 rounded transition-colors",
                previewDevice === "mobile" ? "text-forge-blue" : "text-slate hover:text-charcoal"
              )}
              aria-label="Mobile preview"
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <div
          className={clsx(
            "border border-cloud rounded-card overflow-hidden bg-mist flex items-center justify-center p-4",
            previewDevice === "mobile" ? "max-w-[400px] mx-auto" : ""
          )}
        >
          <iframe
            src={embedUrl}
            width={previewDevice === "mobile" ? "320" : width}
            height={height}
            className="border-none rounded-card"
            title={`Embed preview — ${productName}`}
            loading="lazy"
          />
        </div>
      </div>

      {/* Code output */}
      <div>
        <label className="text-[11px] font-medium text-charcoal uppercase tracking-wide block mb-1.5">
          Embed Code
        </label>
        <div className="relative">
          <pre
            className={clsx(
              "text-[11px] font-mono p-3 rounded-button overflow-x-auto leading-relaxed",
              "bg-[#1a1a2e] text-[#e5e7eb]"
            )}
          >
            <code>{iframeCode}</code>
          </pre>
          <button
            onClick={copyToClipboard}
            className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 text-[10px] rounded bg-white/10 text-white/80 hover:bg-white/20 transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                Copy
              </>
            )}
          </button>
        </div>
        <p className="text-[10px] text-slate mt-1.5">
          Paste this code into your website&apos;s HTML where you want the passport to appear.
        </p>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Upload, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

export default function ImportExportPage() {
  const [pocketLoading, setPocketLoading] = useState(false);
  const [opmlLoading, setOpmlLoading] = useState(false);

  async function handlePocketImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPocketLoading(true);
    try {
      const content = await file.text();
      const res = await fetch("/api/import/pocket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = await res.json() as { imported?: number; skipped?: number; error?: string };
      if (!res.ok) throw new Error(data.error ?? "Import failed");
      toast.success(`Imported ${data.imported ?? 0} bookmarks, skipped ${data.skipped ?? 0}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Pocket import failed");
    } finally {
      setPocketLoading(false);
      e.target.value = "";
    }
  }

  async function handleOpmlImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setOpmlLoading(true);
    try {
      const content = await file.text();
      const res = await fetch("/api/import/opml", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = await res.json() as { imported?: number; skipped?: number; error?: string };
      if (!res.ok) throw new Error(data.error ?? "Import failed");
      toast.success(`Imported ${data.imported ?? 0} feeds, skipped ${data.skipped ?? 0}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "OPML import failed");
    } finally {
      setOpmlLoading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="max-w-lg space-y-8">
      <h2 className="text-lg font-medium text-gray-900">Import &amp; Export</h2>

      {/* Import section */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">Import</h3>
        <div className="space-y-4">
          {/* Pocket */}
          <div className="rounded-xl border border-gray-200 p-4">
            <h4 className="font-medium text-gray-900 mb-1">Import from Pocket</h4>
            <p className="text-sm text-gray-500 mb-3">
              Upload your Pocket HTML export file. Download it from Pocket → Settings → Export.
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                isLoading={pocketLoading}
                leftIcon={<Upload className="h-4 w-4" />}
                onClick={() => document.getElementById("pocket-file-input")?.click()}
                disabled={pocketLoading}
              >
                Choose HTML file
              </Button>
              <input
                id="pocket-file-input"
                type="file"
                accept=".html"
                className="sr-only"
                onChange={handlePocketImport}
              />
            </div>
          </div>

          {/* OPML */}
          <div className="rounded-xl border border-gray-200 p-4">
            <h4 className="font-medium text-gray-900 mb-1">Import OPML feeds</h4>
            <p className="text-sm text-gray-500 mb-3">
              Import RSS feeds from Feedly, Miniflux, NewsBlur, or any OPML-compatible reader.
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                isLoading={opmlLoading}
                leftIcon={<Upload className="h-4 w-4" />}
                onClick={() => document.getElementById("opml-file-input")?.click()}
                disabled={opmlLoading}
              >
                Choose OPML file
              </Button>
              <input
                id="opml-file-input"
                type="file"
                accept=".opml,.xml"
                className="sr-only"
                onChange={handleOpmlImport}
                disabled={opmlLoading}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Export section */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">Export</h3>
        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 p-4">
            <h4 className="font-medium text-gray-900 mb-1">Export all data</h4>
            <p className="text-sm text-gray-500 mb-3">
              Download all your feeds, articles, bookmarks, and collections as JSON.
            </p>
            <a href="/api/export/data" download>
              <Button variant="secondary" size="sm" leftIcon={<Download className="h-4 w-4" />}>
                Download JSON
              </Button>
            </a>
          </div>
          <div className="rounded-xl border border-gray-200 p-4">
            <h4 className="font-medium text-gray-900 mb-1">Export feeds as OPML</h4>
            <p className="text-sm text-gray-500 mb-3">
              Download your feed subscriptions as an OPML file for use in any RSS reader.
            </p>
            <a href="/api/export/opml" download>
              <Button variant="secondary" size="sm" leftIcon={<Download className="h-4 w-4" />}>
                Export OPML
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

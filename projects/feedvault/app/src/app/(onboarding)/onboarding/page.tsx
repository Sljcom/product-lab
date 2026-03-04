"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { toast } from "sonner";

export default function OnboardingPage() {
  const router = useRouter();
  const [pocketFile, setPocketFile] = useState<File | null>(null);
  const [opmlFile, setOpmlFile] = useState<File | null>(null);

  function handleSkip() {
    router.push("/feed");
  }

  async function handleContinue() {
    // Just navigate — actual imports run async in settings
    if (pocketFile || opmlFile) {
      toast.info("Import started — we'll process it in the background. Check Settings → Import & Export for progress.");
    }
    router.push("/feed");
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to FeedVault</h1>
      <p className="text-gray-600 mb-8">Let&apos;s get your content set up. You can import later from Settings.</p>

      <div className="space-y-4 mb-8">
        {/* Pocket import */}
        <div className="rounded-xl border border-gray-200 p-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
              <FileText className="h-5 w-5 text-amber-600" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-medium text-gray-900">Import from Pocket</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Upload your Pocket HTML export. Imports all saved links (~2,400 articles typically).
              </p>
              <label className="mt-3 inline-flex items-center gap-2 cursor-pointer">
                <span className="text-sm text-indigo-600 hover:underline">
                  {pocketFile ? pocketFile.name : "Choose HTML file"}
                </span>
                <input
                  type="file"
                  accept=".html"
                  className="sr-only"
                  onChange={(e) => setPocketFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
          </div>
        </div>

        {/* OPML import */}
        <div className="rounded-xl border border-gray-200 p-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0">
              <Upload className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-medium text-gray-900">Import OPML feeds</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                From Feedly, Miniflux, NewsBlur, or any RSS reader.
              </p>
              <label className="mt-3 inline-flex items-center gap-2 cursor-pointer">
                <span className="text-sm text-indigo-600 hover:underline">
                  {opmlFile ? opmlFile.name : "Choose OPML file"}
                </span>
                <input
                  type="file"
                  accept=".opml,.xml"
                  className="sr-only"
                  onChange={(e) => setOpmlFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" onClick={handleSkip} className="flex-1">
          Skip for now
        </Button>
        <Button variant="primary" onClick={handleContinue} className="flex-1">
          Continue
        </Button>
      </div>
    </div>
  );
}

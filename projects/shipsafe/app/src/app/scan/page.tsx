"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Code,
  Plus,
  X,
  Shield,
  Loader2,
  FileCode,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { FileInput, ScanResult } from "@/types/scan";

const DEMO_CODE = `// Example: Paste your code here to scan it for security issues
const stripe = require('stripe')('sk_live_abc123');

app.get('/users', async (req, res) => {
  const query = \`SELECT * FROM users WHERE id = '\${req.query.id}'\`;
  const result = await db.query(query);
  console.log('User password:', result.password);
  res.json({ data: result, error: error.stack });
});`;

function detectLanguage(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "ts":
    case "tsx":
      return "typescript";
    case "js":
    case "jsx":
      return "javascript";
    case "py":
      return "python";
    case "html":
      return "html";
    case "css":
      return "css";
    default:
      return "javascript";
  }
}

export default function ScanPage() {
  const router = useRouter();
  const [files, setFiles] = useState<FileInput[]>([
    { name: "main.js", content: "", language: "javascript" },
  ]);
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState("");
  const [error, setError] = useState<string | null>(null);

  function addFile() {
    const count = files.length + 1;
    setFiles([
      ...files,
      { name: `file${count}.js`, content: "", language: "javascript" },
    ]);
    setActiveFileIndex(files.length);
  }

  function removeFile(index: number) {
    if (files.length <= 1) return;
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    setActiveFileIndex(Math.min(activeFileIndex, newFiles.length - 1));
  }

  function updateFileName(index: number, name: string) {
    const newFiles = [...files];
    newFiles[index] = {
      ...newFiles[index],
      name,
      language: detectLanguage(name),
    };
    setFiles(newFiles);
  }

  function updateFileContent(index: number, content: string) {
    const newFiles = [...files];
    newFiles[index] = { ...newFiles[index], content };
    setFiles(newFiles);
  }

  function loadDemo() {
    const newFiles = [...files];
    newFiles[activeFileIndex] = {
      ...newFiles[activeFileIndex],
      content: DEMO_CODE,
    };
    setFiles(newFiles);
  }

  async function handleScan() {
    const nonEmptyFiles = files.filter((f) => f.content.trim().length > 0);
    if (nonEmptyFiles.length === 0) {
      setError("Please paste some code to scan.");
      return;
    }

    setError(null);
    setScanning(true);

    const steps = [
      "Parsing your code...",
      "Checking for exposed secrets...",
      "Scanning for injection vulnerabilities...",
      "Analyzing authentication patterns...",
      "Checking data handling...",
      "Generating your report...",
    ];

    for (const step of steps) {
      setScanProgress(step);
      await new Promise((r) => setTimeout(r, 400));
    }

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ files: nonEmptyFiles }),
      });

      if (!response.ok) {
        throw new Error("Scan failed");
      }

      const result: ScanResult = await response.json();

      // Store result in sessionStorage for the report page
      sessionStorage.setItem(`scan-${result.id}`, JSON.stringify(result));

      router.push(`/report/${result.id}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setScanning(false);
    }
  }

  const activeFile = files[activeFileIndex];
  const hasContent = files.some((f) => f.content.trim().length > 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-navy sm:text-3xl">
            Scan Your Code
          </h1>
          <p className="mt-2 text-gray-600">
            Paste your code below and we&apos;ll check it for security issues in
            seconds.
          </p>
        </div>

        {/* File tabs */}
        <div className="mb-0 flex items-center gap-1 overflow-x-auto rounded-t-xl border border-b-0 border-gray-200 bg-gray-50 px-2 py-1.5">
          {files.map((file, index) => (
            <div
              key={index}
              className={cn(
                "group flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors cursor-pointer",
                activeFileIndex === index
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              )}
              onClick={() => setActiveFileIndex(index)}
            >
              <FileCode className="size-3.5 shrink-0" />
              <input
                type="text"
                value={file.name}
                onChange={(e) => updateFileName(index, e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="w-20 bg-transparent text-sm outline-none focus:text-indigo sm:w-28"
                aria-label="File name"
              />
              {files.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(index);
                  }}
                  className="rounded p-0.5 text-gray-400 opacity-0 transition-opacity hover:text-critical group-hover:opacity-100"
                  aria-label="Remove file"
                >
                  <X className="size-3" />
                </button>
              )}
            </div>
          ))}
          <button
            onClick={addFile}
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-600"
            aria-label="Add file"
          >
            <Plus className="size-4" />
          </button>
        </div>

        {/* Code editor */}
        <div className="relative">
          <textarea
            value={activeFile?.content ?? ""}
            onChange={(e) => updateFileContent(activeFileIndex, e.target.value)}
            placeholder="Paste your code here..."
            className="h-80 w-full resize-y rounded-b-xl border border-gray-200 bg-gray-100 p-4 font-mono text-sm leading-relaxed text-gray-800 placeholder:text-gray-400 focus:border-indigo focus:outline-none focus:ring-2 focus:ring-indigo/20 sm:h-96"
            spellCheck={false}
          />
          {!hasContent && (
            <button
              onClick={loadDemo}
              className="absolute right-3 top-3 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-500 shadow-sm transition-colors hover:bg-gray-50 hover:text-indigo"
            >
              Load example
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="mt-3 rounded-lg bg-critical-bg px-4 py-2 text-sm text-critical">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            {files.length} file{files.length !== 1 ? "s" : ""}
            {hasContent && " ready to scan"}
          </p>
          <div className="flex items-center gap-2">
            {hasContent && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFiles([
                    {
                      name: "main.js",
                      content: "",
                      language: "javascript",
                    },
                  ]);
                  setActiveFileIndex(0);
                }}
              >
                <Trash2 className="size-4" />
                Clear
              </Button>
            )}
            <Button
              size="lg"
              onClick={handleScan}
              disabled={scanning || !hasContent}
            >
              {scanning ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Shield className="size-4" />
                  Start Security Scan
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Scanning overlay */}
        {scanning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 flex flex-col items-center gap-4 rounded-xl border border-indigo-subtle bg-indigo-subtle/30 px-6 py-10"
          >
            <div className="relative">
              <Shield className="size-12 text-indigo" />
              <div className="absolute inset-0 animate-ping">
                <Shield className="size-12 text-indigo opacity-30" />
              </div>
            </div>
            <p className="text-sm font-medium text-gray-700">{scanProgress}</p>
            <div className="h-1.5 w-48 overflow-hidden rounded-full bg-gray-200">
              <motion.div
                className="h-full rounded-full bg-indigo"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3, ease: "linear" }}
              />
            </div>
          </motion.div>
        )}

        {/* Info */}
        <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <div className="flex items-start gap-3">
            <Code className="mt-0.5 size-5 shrink-0 text-indigo" />
            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                What we check for
              </h3>
              <ul className="mt-2 grid grid-cols-1 gap-1.5 text-sm text-gray-600 sm:grid-cols-2">
                <li className="flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-critical" />
                  Exposed API keys & secrets
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-critical" />
                  SQL injection & XSS
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-warning" />
                  Missing authentication
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-warning" />
                  Input validation gaps
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-warning" />
                  Data exposure risks
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="size-1 rounded-full bg-warning" />
                  Insecure configurations
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

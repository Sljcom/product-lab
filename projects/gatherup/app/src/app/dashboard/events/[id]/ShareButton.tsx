"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

interface ShareButtonProps {
  slug: string;
}

export function ShareButton({ slug }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const eventUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/e/${slug}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(eventUrl);
      setCopied(true);
      toast.success("Link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link");
    }
  }

  return (
    <Card>
      <h2 className="text-lg font-semibold text-gray-900">Share Event</h2>
      <p className="mt-1 text-sm text-gray-500">
        Send this link to your guests — no app download needed.
      </p>
      <div className="mt-3 flex gap-2">
        <input
          readOnly
          value={eventUrl}
          className="flex-1 rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-700"
          onClick={(e) => (e.target as HTMLInputElement).select()}
        />
        <Button onClick={copyLink} variant={copied ? "secondary" : "primary"}>
          {copied ? "Copied!" : "Copy Link"}
        </Button>
      </div>
    </Card>
  );
}

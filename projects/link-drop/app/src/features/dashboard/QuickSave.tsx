import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/Button";
import { isValidUrl } from "@/lib/utils";
import { useUiStore } from "@/store/uiStore";

export function QuickSave() {
  const [url, setUrl] = useState("");
  const { openSaveLinkModal } = useUiStore();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;

    const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;
    if (!isValidUrl(normalizedUrl)) return;

    // Store URL temporarily for the modal
    sessionStorage.setItem("quicksave-url", normalizedUrl);
    openSaveLinkModal();
    setUrl("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Paste a URL to save..."
        className="flex-1 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary transition-colors focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
      />
      <Button type="submit" size="md">
        <Plus className="size-4" />
        Save
      </Button>
    </form>
  );
}

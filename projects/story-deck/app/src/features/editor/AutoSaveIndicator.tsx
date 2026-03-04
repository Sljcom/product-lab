import { useStoryStore } from "@/stores/useStoryStore";

function AutoSaveIndicator() {
  const { isSaving, lastSaved } = useStoryStore();

  if (isSaving) {
    return (
      <p className="text-xs text-sepia-light font-sans flex items-center gap-1">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-story animate-pulse" />
        Saving...
      </p>
    );
  }

  if (lastSaved) {
    const timeAgo = new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(
      -Math.round((Date.now() - lastSaved.getTime()) / 60000),
      "minute"
    );
    return (
      <p className="text-xs text-sepia-light font-sans">
        Saved {timeAgo}
      </p>
    );
  }

  return null;
}

export default AutoSaveIndicator;

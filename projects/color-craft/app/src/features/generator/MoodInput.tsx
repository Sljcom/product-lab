import { Search } from "lucide-react";
import { useState } from "react";
import { MOOD_TAGS } from "@/lib/constants";
import clsx from "clsx";
import type { MoodTag } from "@/types/palette";

interface MoodInputProps {
  keyword: string;
  onGenerate: (keyword: string) => void;
}

function MoodInput({ keyword, onGenerate }: MoodInputProps) {
  const [input, setInput] = useState(keyword);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onGenerate(input.trim());
    }
  };

  const handleTagClick = (tag: MoodTag) => {
    setInput(tag);
    onGenerate(tag);
  };

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" strokeWidth={1.5} />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a mood or keyword..."
            className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          Generate
        </button>
      </form>

      <div className="flex flex-wrap gap-1.5">
        {MOOD_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => handleTagClick(tag)}
            className={clsx(
              "rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
              keyword === tag
                ? "bg-accent text-white"
                : "border border-border text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
            )}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoodInput;

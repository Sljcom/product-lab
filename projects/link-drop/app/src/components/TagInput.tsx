import { useState, useCallback } from "react";
import clsx from "clsx";
import { X, Plus } from "lucide-react";

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
  maxTags?: number;
}

export function TagInput({
  tags,
  onChange,
  suggestions = [],
  placeholder = "Add a tag...",
  maxTags = 10,
}: TagInputProps) {
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const addTag = useCallback(
    (tag: string) => {
      const trimmed = tag.trim().toLowerCase();
      if (!trimmed || tags.includes(trimmed) || tags.length >= maxTags) return;
      onChange([...tags, trimmed]);
      setInput("");
      setShowSuggestions(false);
    },
    [tags, onChange, maxTags]
  );

  const removeTag = useCallback(
    (tag: string) => {
      onChange(tags.filter((t) => t !== tag));
    },
    [tags, onChange]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(input);
    } else if (e.key === "Backspace" && !input && tags.length > 0) {
      const last = tags[tags.length - 1];
      if (last) removeTag(last);
    }
  };

  const filteredSuggestions = suggestions.filter(
    (s) =>
      s.toLowerCase().includes(input.toLowerCase()) && !tags.includes(s)
  );

  return (
    <div className="relative">
      <div
        className={clsx(
          "flex flex-wrap items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2",
          "focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100"
        )}
      >
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-700"
          >
            {tag}
            <button
              onClick={() => removeTag(tag)}
              className="rounded-full p-0.5 hover:bg-primary-200"
              aria-label={`Remove tag ${tag}`}
            >
              <X className="size-3" />
            </button>
          </span>
        ))}
        {tags.length < maxTags && (
          <input
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setShowSuggestions(true);
            }}
            onKeyDown={handleKeyDown}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            placeholder={tags.length === 0 ? placeholder : ""}
            className="min-w-[80px] flex-1 bg-transparent text-sm outline-none placeholder:text-text-tertiary"
          />
        )}
      </div>
      {showSuggestions && filteredSuggestions.length > 0 && input && (
        <div className="absolute top-full left-0 z-20 mt-1 w-full rounded-lg border border-border bg-surface py-1 shadow-card-hover">
          {filteredSuggestions.slice(0, 5).map((suggestion) => (
            <button
              key={suggestion}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => addTag(suggestion)}
              className="flex w-full items-center gap-2 px-3 py-1.5 text-sm text-text-primary hover:bg-surface-alt"
            >
              <Plus className="size-3 text-text-tertiary" />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

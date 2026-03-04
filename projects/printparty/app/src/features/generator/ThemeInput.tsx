"use client";

import { useState, useRef } from "react";
import { Search, X } from "lucide-react";
import { clsx } from "clsx";
import { THEME_SUGGESTIONS } from "@/lib/constants";

interface ThemeInputProps {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export function ThemeInput({ value, onChange, onGenerate, isGenerating }: ThemeInputProps) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim()) {
      onGenerate();
    }
  };

  const handleClear = () => {
    onChange("");
    inputRef.current?.focus();
  };

  const handleSuggestion = (suggestion: string) => {
    onChange(suggestion);
    setTimeout(onGenerate, 50);
  };

  return (
    <div className="w-full">
      {/* Main search input */}
      <div
        className={clsx(
          "relative flex items-center rounded-2xl border-2 bg-white transition-all duration-200",
          focused
            ? "border-brand-coral shadow-[0_0_0_4px_rgba(244,98,58,0.12)]"
            : "border-stone-200 shadow-sm hover:border-stone-300"
        )}
      >
        <div className="pl-4 text-stone-400 flex-shrink-0">
          <Search size={20} strokeWidth={1.5} />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Enter a theme (e.g. Dinosaur, Minecraft, Unicorn...)"
          className="flex-1 bg-transparent px-4 py-4 text-base font-sans text-brand-charcoal placeholder:text-stone-400 focus:outline-none"
          aria-label="Theme input"
        />
        {value && (
          <button
            onClick={handleClear}
            className="mr-2 text-stone-400 hover:text-stone-600 transition-colors p-1 rounded-lg hover:bg-stone-100"
            aria-label="Clear theme"
          >
            <X size={16} />
          </button>
        )}
        <button
          onClick={onGenerate}
          disabled={!value.trim() || isGenerating}
          className={clsx(
            "mr-2 px-5 py-2.5 rounded-xl text-sm font-semibold font-sans transition-all duration-150",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "bg-brand-coral text-white hover:bg-brand-coral-dark active:scale-[0.98]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-coral focus-visible:ring-offset-2"
          )}
        >
          {isGenerating ? "Generating..." : "Generate"}
        </button>
      </div>

      {/* Theme suggestion chips */}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="text-xs text-stone-400 font-sans py-1">Try:</span>
        {THEME_SUGGESTIONS.slice(0, 10).map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => handleSuggestion(suggestion)}
            className={clsx(
              "px-3 py-1 rounded-full text-sm font-sans font-medium border transition-all duration-150",
              value === suggestion
                ? "bg-brand-coral border-brand-coral text-white"
                : "bg-white border-stone-200 text-stone-600 hover:border-brand-coral hover:text-brand-coral"
            )}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}

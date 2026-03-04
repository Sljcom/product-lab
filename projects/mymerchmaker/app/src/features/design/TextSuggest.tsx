"use client";

import { useState, useMemo } from "react";
import clsx from "clsx";
import { Lightbulb, Search, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { TEXT_CATEGORIES, searchSuggestions } from "./textSuggestions";

interface TextSuggestProps {
  onSelect: (text: string) => void;
}

export function TextSuggest({ onSelect }: TextSuggestProps) {
  const [expanded, setExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const results = useMemo(() => {
    if (activeCategory) {
      const cat = TEXT_CATEGORIES.find((c) => c.id === activeCategory);
      return cat ? [{ categoryLabel: cat.label, suggestions: cat.suggestions }] : [];
    }
    return searchSuggestions(searchQuery);
  }, [searchQuery, activeCategory]);

  if (!expanded) {
    return (
      <button
        onClick={() => setExpanded(true)}
        className="group flex w-full items-center gap-2 rounded-lg border border-dashed border-gray-300 bg-gray-50/50 px-3 py-2.5 text-left text-sm text-gray-500 transition-colors hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-600 dark:border-gray-600 dark:bg-gray-800/50 dark:text-gray-400 dark:hover:border-brand-600 dark:hover:bg-brand-950/50 dark:hover:text-brand-400"
      >
        <Lightbulb className="h-4 w-4 shrink-0 text-gray-400 transition-colors group-hover:text-brand-500" />
        <span className="flex-1">Need inspiration? Browse text ideas</span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-gray-400" />
      </button>
    );
  }

  return (
    <div className="rounded-xl border border-brand-200 bg-gradient-to-b from-brand-50/50 to-white dark:border-brand-800 dark:from-brand-950/50 dark:to-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-brand-100 px-3 py-2 dark:border-brand-800">
        <div className="flex items-center gap-1.5 text-sm font-medium text-brand-700 dark:text-brand-400">
          <Sparkles className="h-3.5 w-3.5" />
          Text Ideas
        </div>
        <button
          onClick={() => {
            setExpanded(false);
            setSearchQuery("");
            setActiveCategory(null);
          }}
          className="flex items-center gap-1 rounded-md px-2 py-0.5 text-xs text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
        >
          Collapse
          <ChevronUp className="h-3 w-3" />
        </button>
      </div>

      <div className="p-3">
        {/* Search input */}
        <div className="relative mb-3">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setActiveCategory(null);
            }}
            placeholder='Describe what you need... (e.g., "funny dog", "birthday")'
            className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-8 pr-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:focus:border-brand-500 dark:focus:ring-brand-900"
          />
        </div>

        {/* Category pills */}
        <div className="mb-3 flex flex-wrap gap-1.5">
          {TEXT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(activeCategory === cat.id ? null : cat.id);
                setSearchQuery("");
              }}
              className={clsx(
                "rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                activeCategory === cat.id
                  ? "bg-brand-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Suggestions */}
        <div className="max-h-56 space-y-3 overflow-y-auto">
          {results.map((group) => (
            <div key={group.categoryLabel}>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                {group.categoryLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.suggestions.map((text) => (
                  <button
                    key={text}
                    onClick={() => onSelect(text)}
                    className="rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs text-gray-700 transition-all hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 active:scale-95 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-brand-600 dark:hover:bg-brand-950 dark:hover:text-brand-400"
                    title={`Use "${text}"`}
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {results.length === 0 && (
            <p className="py-4 text-center text-xs text-gray-400">
              No matching suggestions found. Try a different search term.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

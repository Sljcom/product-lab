"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import {
  Lightbulb,
  ChevronDown,
  Search,
  Sparkles,
  Shuffle,
} from "lucide-react";
import { PROMPT_CATEGORIES, searchPrompts } from "./promptSuggestions";

interface PromptSuggestProps {
  onSelect: (prompt: string) => void;
}

export function PromptSuggest({ onSelect }: PromptSuggestProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = useMemo(
    () => (searchQuery.trim() ? searchPrompts(searchQuery) : []),
    [searchQuery]
  );

  const randomPrompt = useMemo(() => {
    const allPrompts = PROMPT_CATEGORIES.flatMap((c) => c.prompts);
    return allPrompts[Math.floor(Math.random() * allPrompts.length)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]); // Re-randomize when panel opens

  const handleSelect = (prompt: string) => {
    onSelect(prompt);
    setIsOpen(false);
    setSearchQuery("");
    setActiveCategory(null);
  };

  const handleSurpriseMe = () => {
    const allPrompts = PROMPT_CATEGORIES.flatMap((c) => c.prompts);
    const idx = Math.floor(Math.random() * allPrompts.length);
    const random = allPrompts[idx];
    if (random) handleSelect(random);
  };

  const activePrompts = activeCategory
    ? PROMPT_CATEGORIES.find((c) => c.id === activeCategory)?.prompts ?? []
    : [];

  const showSearch = searchQuery.trim().length > 0;

  return (
    <div>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex w-full items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-left text-sm transition-colors hover:border-brand-300 hover:bg-brand-50/50 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-brand-700 dark:hover:bg-brand-950/50"
      >
        <Lightbulb className="h-4 w-4 text-amber-500" />
        <span className="flex-1 font-medium text-gray-600 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-gray-100">
          Need inspiration? Browse prompt ideas
        </span>
        <ChevronDown
          className={clsx(
            "h-4 w-4 text-gray-400 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Expandable panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-2 rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-800">
              {/* Search + Surprise Me */}
              <div className="mb-3 flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search prompts..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (e.target.value.trim()) setActiveCategory(null);
                    }}
                    className="w-full rounded-md border border-gray-200 bg-gray-50 py-1.5 pl-8 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-300 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-brand-500 dark:focus:bg-gray-700"
                  />
                </div>
                <button
                  onClick={handleSurpriseMe}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 transition-colors hover:bg-brand-100 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300 dark:hover:bg-brand-900"
                >
                  <Shuffle className="h-3 w-3" />
                  Surprise me
                </button>
              </div>

              {/* Search results */}
              {showSearch && (
                <div className="max-h-48 overflow-y-auto">
                  {searchResults.length > 0 ? (
                    <div className="flex flex-col gap-1">
                      {searchResults.map(({ prompt, category }) => (
                        <button
                          key={prompt}
                          onClick={() => handleSelect(prompt)}
                          className="group flex items-start gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-brand-50 dark:hover:bg-brand-950/50"
                        >
                          <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-brand-400 opacity-0 transition-opacity group-hover:opacity-100" />
                          <div className="min-w-0 flex-1">
                            <p className="text-gray-700 group-hover:text-brand-700 dark:text-gray-300 dark:group-hover:text-brand-300">
                              {prompt}
                            </p>
                            <p className="text-[10px] text-gray-400 dark:text-gray-500">
                              {category}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="py-3 text-center text-xs text-gray-400 dark:text-gray-500">
                      No prompts match &ldquo;{searchQuery}&rdquo;
                    </p>
                  )}
                </div>
              )}

              {/* Category pills */}
              {!showSearch && (
                <>
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {PROMPT_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() =>
                          setActiveCategory(
                            activeCategory === cat.id ? null : cat.id
                          )
                        }
                        className={clsx(
                          "rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                          activeCategory === cat.id
                            ? "bg-brand-600 text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600"
                        )}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>

                  {/* Category prompts */}
                  <AnimatePresence mode="wait">
                    {activeCategory && activePrompts.length > 0 && (
                      <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.15 }}
                        className="max-h-48 overflow-y-auto"
                      >
                        <div className="flex flex-col gap-1">
                          {activePrompts.map((prompt) => (
                            <button
                              key={prompt}
                              onClick={() => handleSelect(prompt)}
                              className="group flex items-start gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-brand-50 dark:hover:bg-brand-950/50"
                            >
                              <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-brand-400 opacity-0 transition-opacity group-hover:opacity-100" />
                              <p className="text-gray-700 group-hover:text-brand-700 dark:text-gray-300 dark:group-hover:text-brand-300">
                                {prompt}
                              </p>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Hint when no category selected */}
                  {!activeCategory && (
                    <div className="py-2 text-center">
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Pick a category above or try &ldquo;{randomPrompt?.slice(0, 40)}...&rdquo;
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

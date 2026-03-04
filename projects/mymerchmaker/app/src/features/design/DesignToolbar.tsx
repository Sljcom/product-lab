"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Upload, Wand2, ImagePlus, Palette, Type, Layers, Clock, Combine, type LucideIcon } from "lucide-react";
import { ImageUploader } from "./ImageUploader";
import { AIGenerator } from "./AIGenerator";
import { AIImg2Img } from "./AIImg2Img";
import { StyleTransfer } from "./StyleTransfer";
import { ImageComposer } from "./ImageComposer";
import { TextEditor } from "./TextEditor";
import { DesignTemplates } from "./DesignTemplates";
import { DesignHistory } from "./DesignHistory";
import { useDesign } from "./useDesign";
import { useDesignHistory } from "./useDesignHistory";
import { toast } from "@/lib/useToast";

type Tab = "upload" | "ai-create" | "ai-remix" | "ai-style" | "compose" | "text" | "templates" | "history";

const TABS: Array<{ id: Tab; label: string; Icon: LucideIcon }> = [
  { id: "upload", label: "Upload", Icon: Upload },
  { id: "ai-create", label: "AI Create", Icon: Wand2 },
  { id: "ai-remix", label: "AI Remix", Icon: ImagePlus },
  { id: "ai-style", label: "Style Transfer", Icon: Palette },
  { id: "compose", label: "Compose", Icon: Combine },
  { id: "text", label: "Add Text", Icon: Type },
  { id: "templates", label: "Templates", Icon: Layers },
  { id: "history", label: "History", Icon: Clock },
];

interface DesignToolbarProps {
  productTitle?: string;
}

export function DesignToolbar({ productTitle }: DesignToolbarProps) {
  const [activeTab, setActiveTab] = useState<Tab>("upload");
  const [direction, setDirection] = useState(0); // -1 = left, 0 = initial, 1 = right
  const setDesignImage = useDesign((s) => s.setDesignImage);
  const setOriginalImage = useDesign((s) => s.setOriginalImage);
  const addHistoryEntry = useDesignHistory((s) => s.addEntry);
  const historyCount = useDesignHistory((s) => s.entries.length);

  const switchTab = useCallback((newTab: Tab) => {
    const currentIndex = TABS.findIndex((t) => t.id === activeTab);
    const newIndex = TABS.findIndex((t) => t.id === newTab);
    setDirection(newIndex > currentIndex ? 1 : -1);
    setActiveTab(newTab);
  }, [activeTab]);

  const handleImageSelect = async (file: File, previewUrl: string) => {
    setOriginalImage(previewUrl);
    setDesignImage(previewUrl, false);

    // Save to design history
    addHistoryEntry({
      imageUrl: previewUrl,
      thumbnailUrl: previewUrl,
      label: file.name.replace(/\.[^.]+$/, ""),
      isAiGenerated: false,
      aiPrompt: null,
      aiStyle: null,
    });

    toast.success("Image uploaded and applied");

    // Upload to server for AI processing
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = (await res.json()) as { url: string };
        setOriginalImage(data.url);
      }
    } catch {
      // Keep using local preview — upload failed but user can still see their image
    }
  };

  const tabListRef = useRef<HTMLDivElement>(null);

  const handleTabKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>) => {
      const currentIndex = TABS.findIndex((t) => t.id === activeTab);
      let nextIndex = currentIndex;

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
          e.preventDefault();
          nextIndex = (currentIndex + 1) % TABS.length;
          break;
        case "ArrowLeft":
        case "ArrowUp":
          e.preventDefault();
          nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
          break;
        case "Home":
          e.preventDefault();
          nextIndex = 0;
          break;
        case "End":
          e.preventDefault();
          nextIndex = TABS.length - 1;
          break;
        default:
          return;
      }

      const nextTab = TABS[nextIndex];
      if (!nextTab) return;
      switchTab(nextTab.id);

      // Focus the newly active tab button
      const tabList = tabListRef.current;
      if (tabList) {
        const buttons = tabList.querySelectorAll<HTMLButtonElement>('[role="tab"]');
        buttons[nextIndex]?.focus();
      }
    },
    [activeTab, switchTab]
  );

  const panelId = `design-tabpanel-${activeTab}`;

  return (
    <div className="flex flex-col gap-4">
      {/* Tab Bar */}
      <div className="-mx-1 overflow-x-auto px-1 scrollbar-hide">
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Design tools"
          className="flex gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-800 sm:flex-wrap"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`design-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => switchTab(tab.id)}
                onKeyDown={handleTabKeyDown}
                className={clsx(
                  "flex shrink-0 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition-colors sm:flex-1 sm:text-sm",
                  isActive
                    ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-gray-100"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                )}
              >
                <tab.Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{tab.label}</span>
                {tab.id === "history" && historyCount > 0 && (
                  <span
                    aria-label={`${historyCount} designs in history`}
                    className={clsx(
                      "hidden h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold sm:inline-flex",
                      isActive
                        ? "bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                        : "bg-gray-200 text-gray-600 dark:bg-gray-600 dark:text-gray-300"
                    )}
                  >
                    {historyCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[200px]">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={activeTab}
            id={panelId}
            role="tabpanel"
            aria-labelledby={`design-tab-${activeTab}`}
            custom={direction}
            initial={{ opacity: 0, x: direction * 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -16 }}
            transition={{ duration: 0.15, ease: "easeInOut" }}
          >
            {activeTab === "upload" && (
              <ImageUploader onImageSelect={handleImageSelect} productTitle={productTitle} />
            )}
            {activeTab === "ai-create" && <AIGenerator />}
            {activeTab === "ai-remix" && <AIImg2Img />}
            {activeTab === "ai-style" && <StyleTransfer />}
            {activeTab === "compose" && <ImageComposer />}
            {activeTab === "text" && <TextEditor />}
            {activeTab === "templates" && <DesignTemplates />}
            {activeTab === "history" && <DesignHistory />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

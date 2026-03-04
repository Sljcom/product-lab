"use client";

import { useState } from "react";
import clsx from "clsx";

interface Tab {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  onChange?: (id: string) => void;
  children?: (activeTab: string) => React.ReactNode;
  className?: string;
}

export default function Tabs({
  tabs,
  defaultTab,
  onChange,
  children,
  className,
}: TabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id ?? "");

  function handleSelect(id: string) {
    setActive(id);
    onChange?.(id);
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        className="flex gap-1 rounded-xl bg-slate-100 p-1 w-fit"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active === tab.id}
              onClick={() => handleSelect(tab.id)}
              className={clsx(
                "flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all",
                active === tab.id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              {Icon && <Icon className="h-4 w-4" />}
              {tab.label}
            </button>
          );
        })}
      </div>
      {children && (
        <div role="tabpanel" className="mt-4">
          {children(active)}
        </div>
      )}
    </div>
  );
}

"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import clsx from "clsx";

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface ThemeToggleProps {
  variant?: "icon" | "full";
}

export function ThemeToggle({ variant = "icon" }: ThemeToggleProps) {
  const mounted = useIsMounted();
  const { theme, setTheme } = useTheme();

  if (!mounted) {
    return variant === "icon" ? (
      <div className="h-9 w-9 rounded-lg" />
    ) : (
      <div className="h-9 w-[132px] rounded-lg" />
    );
  }

  if (variant === "icon") {
    const nextTheme = theme === "dark" ? "light" : theme === "light" ? "system" : "dark";
    const Icon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;
    const label = theme === "dark" ? "Dark mode" : theme === "light" ? "Light mode" : "System theme";

    return (
      <button
        onClick={() => setTheme(nextTheme)}
        className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
        aria-label={`${label} — click to change`}
        title={label}
      >
        <Icon className="h-5 w-5" />
      </button>
    );
  }

  // Full segmented control for Settings page
  const options = [
    { value: "light", Icon: Sun, label: "Light" },
    { value: "system", Icon: Monitor, label: "System" },
    { value: "dark", Icon: Moon, label: "Dark" },
  ] as const;

  return (
    <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 dark:border-gray-700 dark:bg-gray-800">
      {options.map(({ value, Icon, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          className={clsx(
            "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
            theme === value
              ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-gray-100"
              : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          )}
          aria-pressed={theme === value}
        >
          <Icon className="h-3.5 w-3.5" />
          {label}
        </button>
      ))}
    </div>
  );
}

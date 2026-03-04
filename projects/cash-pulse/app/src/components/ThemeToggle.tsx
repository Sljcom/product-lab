import { useEffect } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import clsx from "clsx";
import { useAppStore } from "@/stores/useAppStore.ts";

export function ThemeToggle() {
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme === "light") {
      root.classList.remove("dark");
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", prefersDark);
    }
  }, [theme]);

  useEffect(() => {
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      document.documentElement.classList.toggle("dark", e.matches);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [theme]);

  const options = [
    { value: "light" as const, icon: Sun, label: "Light" },
    { value: "dark" as const, icon: Moon, label: "Dark" },
    { value: "system" as const, icon: Monitor, label: "System" },
  ];

  return (
    <div className="flex items-center gap-1 rounded-[var(--radius-button)] bg-surface-hover p-1">
      {options.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          className={clsx(
            "rounded-[var(--radius-badge)] p-1.5 transition-colors",
            theme === value
              ? "bg-surface text-primary-600 shadow-sm"
              : "text-text-muted hover:text-text-secondary",
          )}
          aria-label={label}
          title={label}
        >
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  );
}

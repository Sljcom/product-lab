import { Sun, Moon, Monitor } from "lucide-react";
import clsx from "clsx";
import type { ThemeMode } from "@/types";

interface ThemeToggleProps {
  themeMode: ThemeMode;
  onToggle: () => void;
}

function ThemeToggle({ themeMode, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={clsx(
        "rounded-lg p-2 text-text-secondary transition-colors",
        "hover:bg-surface-hover hover:text-text-primary",
        "dark:text-[#9CA3AF] dark:hover:bg-[#28282F] dark:hover:text-[#EDEDEF]"
      )}
      aria-label={`Theme: ${themeMode}. Click to change.`}
    >
      {themeMode === "light" && <Sun className="size-5" />}
      {themeMode === "dark" && <Moon className="size-5" />}
      {themeMode === "system" && <Monitor className="size-5" />}
    </button>
  );
}

export default ThemeToggle;

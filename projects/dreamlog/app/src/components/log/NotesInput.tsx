import { useRef, useCallback, useEffect } from "react";
import { FileText } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface NotesInputProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const MAX_CHARS = 500;

export function NotesInput({ value, onChange, className }: NotesInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  function handleChange(text: string) {
    if (text.length <= MAX_CHARS) {
      onChange(text);
    }
  }

  const remaining = MAX_CHARS - value.length;
  const isNearLimit = remaining <= 50;

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="size-4 text-lavender-light" />
          <span className="text-sm font-medium text-mist">
            Notes{" "}
            <span className="text-mist/50">(optional)</span>
          </span>
        </div>
        <span
          className={cn(
            "text-xs tabular-nums transition-colors",
            isNearLimit ? "text-amber" : "text-mist/40"
          )}
        >
          {value.length}/{MAX_CHARS}
        </span>
      </div>

      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Any other notes about last night..."
        rows={2}
        className="w-full resize-none overflow-hidden rounded-xl border border-dusk-light bg-dusk-light px-4 py-3 text-sm leading-relaxed text-moonlight placeholder:text-mist/40 transition-colors focus:border-lavender focus:outline-none focus:ring-1 focus:ring-lavender"
      />
    </div>
  );
}

import { cn } from "@/lib/utils";

interface RaceTextProps {
  text: string;
  currentIndex: number;
  errors: Set<number>;
}

function RaceText({ text, currentIndex, errors }: RaceTextProps) {
  return (
    <div className="rounded-xl border border-brand-border bg-brand-surface p-6 font-mono text-xl leading-[1.8] select-none">
      {text.split("").map((char, i) => {
        const isTyped = i < currentIndex;
        const isCurrent = i === currentIndex;
        const isError = errors.has(i);

        return (
          <span
            key={i}
            className={cn(
              "relative inline",
              isTyped && !isError && "text-brand-success",
              isTyped && isError && "text-brand-error bg-brand-error/10",
              !isTyped && !isCurrent && "text-brand-text-secondary",
              isCurrent && "text-brand-text",
            )}
          >
            {isCurrent && (
              <span className="absolute -left-[1px] top-0 h-full w-[2px] bg-brand-accent animate-cursor-blink" />
            )}
            {char === " " && isTyped && isError ? (
              <span className="bg-brand-error/30">&nbsp;</span>
            ) : char === "\n" ? (
              <>
                {"\u21B5"}
                <br />
              </>
            ) : (
              char
            )}
          </span>
        );
      })}
    </div>
  );
}

export default RaceText;

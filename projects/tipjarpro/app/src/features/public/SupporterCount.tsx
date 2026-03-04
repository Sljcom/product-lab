"use client";

import { useEffect, useRef, useState } from "react";
import { Users } from "lucide-react";

interface SupporterCountProps {
  count: number;
  recentNames?: (string | null)[];
  creatorName: string;
}

function useCountUp(target: number, duration: number = 1200) {
  const [value, setValue] = useState(0);
  const startTime = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    startTime.current = null;

    function tick(now: number) {
      if (!startTime.current) startTime.current = now;
      const elapsed = now - startTime.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return value;
}

export default function SupporterCount({
  count,
  recentNames = [],
  creatorName,
}: SupporterCountProps) {
  const displayedCount = useCountUp(count);
  const validNames = recentNames.filter(Boolean) as string[];

  if (count === 0) return null;

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-4 py-2">
        <Users className="h-4 w-4 text-indigo-500" />
        <span className="text-sm font-semibold text-indigo-700">
          {displayedCount.toLocaleString()}
        </span>
        <span className="text-sm text-indigo-500">
          {count === 1 ? "person supports" : "people support"} {creatorName}
        </span>
      </div>

      {validNames.length > 0 && (
        <p className="text-xs text-slate-400">
          Including{" "}
          {validNames.slice(0, 3).join(", ")}
          {validNames.length > 3 && ` and ${validNames.length - 3} more`}
        </p>
      )}
    </div>
  );
}

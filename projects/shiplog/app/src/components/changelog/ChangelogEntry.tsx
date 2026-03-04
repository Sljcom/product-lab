import { Badge } from "@/components/ui/Badge";
import type { EntryCategory } from "@/types/changelog";

interface ChangelogEntryProps {
  category: EntryCategory;
  content: string;
}

export function ChangelogEntry({ category, content }: ChangelogEntryProps) {
  return (
    <li className="flex items-start gap-2.5 text-sm">
      <Badge variant={category} className="mt-0.5 shrink-0" />
      <span className="text-slate-700 dark:text-slate-300">{content}</span>
    </li>
  );
}

import { VersionBadge } from "./VersionBadge";
import { ChangelogEntry } from "./ChangelogEntry";
import { formatDate } from "@/lib/utils";
import type { EntryCategory } from "@/types/changelog";

interface ReleaseData {
  version: string;
  publishedAt: string;
  entries: Array<{
    id: string;
    category: EntryCategory;
    content: string;
  }>;
}

interface ChangelogListProps {
  releases: ReleaseData[];
}

export function ChangelogList({ releases }: ChangelogListProps) {
  return (
    <div className="space-y-10">
      {releases.map((release) => (
        <article key={release.version} id={release.version}>
          <div className="flex items-center gap-3">
            <VersionBadge version={release.version} />
            <time
              dateTime={release.publishedAt}
              className="text-sm text-slate-400 dark:text-slate-500"
            >
              {formatDate(release.publishedAt)}
            </time>
          </div>
          <ul className="mt-4 space-y-2.5">
            {release.entries.map((entry) => (
              <ChangelogEntry
                key={entry.id}
                category={entry.category}
                content={entry.content}
              />
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

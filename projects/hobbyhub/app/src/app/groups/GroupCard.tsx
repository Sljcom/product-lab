import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { Database } from "@/types/database";

type Group = Database["public"]["Tables"]["groups"]["Row"];

interface GroupCardProps {
  group: Group;
  nextEventDate?: string | null;
}

export function GroupCard({ group, nextEventDate }: GroupCardProps) {
  return (
    <Card className="flex h-full flex-col transition-shadow hover:shadow-md">
      {group.cover_image_url && (
        <img
          src={group.cover_image_url}
          alt={group.name}
          className="-mx-5 -mt-5 mb-4 h-32 w-[calc(100%+2.5rem)] rounded-t-xl object-cover"
        />
      )}

      <div className="flex flex-1 flex-col">
        <div className="mb-2">
          <Badge>{group.category}</Badge>
        </div>

        <Link
          href={`/groups/${group.slug}`}
          className="text-lg font-semibold text-gray-900 hover:text-blue-600"
        >
          {group.name}
        </Link>

        {group.description && (
          <p className="mt-1 line-clamp-2 text-sm text-gray-600">
            {group.description}
          </p>
        )}

        <div className="mt-auto pt-4">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              {group.location}
            </span>

            <span className="flex items-center gap-1">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                />
              </svg>
              {group.member_count} member{group.member_count !== 1 ? "s" : ""}
            </span>
          </div>

          {nextEventDate && (
            <p className="mt-2 text-xs text-blue-600">
              Next event: {new Date(nextEventDate).toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}

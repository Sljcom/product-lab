import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import type { Database } from "@/types/database";

type GroupMemberWithProfile = Database["public"]["Tables"]["group_members"]["Row"] & {
  profiles: Database["public"]["Tables"]["profiles"]["Row"] | null;
};

interface MemberPreviewProps {
  members: GroupMemberWithProfile[];
  totalCount: number;
  slug: string;
}

export function MemberPreview({ members, totalCount, slug }: MemberPreviewProps) {
  const remaining = totalCount - members.length;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">
          Members ({totalCount})
        </h3>
        <Link
          href={`/groups/${slug}/members`}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          View all
        </Link>
      </div>
      <div className="mt-2 flex -space-x-2">
        {members.map((member) => (
          <Avatar
            key={member.id}
            name={member.profiles?.name ?? "Unknown"}
            imageUrl={member.profiles?.avatar_url}
            size="sm"
            className="ring-2 ring-white"
          />
        ))}
        {remaining > 0 && (
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gray-100 text-xs font-medium text-gray-600">
            +{remaining}
          </div>
        )}
      </div>
    </div>
  );
}

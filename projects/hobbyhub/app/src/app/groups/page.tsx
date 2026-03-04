import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/Button";
import { GroupCard } from "./GroupCard";
import { GroupSearch } from "./GroupSearch";

export const metadata: Metadata = {
  title: "Browse Groups",
  description:
    "Discover hobby groups near you. Find people who share your interests in sports, crafts, gaming, and more.",
  openGraph: {
    title: "Browse Groups | HobbyHub",
    description:
      "Discover hobby groups near you. Find people who share your interests.",
  },
};

const GROUPS_PER_PAGE = 12;

interface PageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    page?: string;
  }>;
}

export default async function GroupsPage({ searchParams }: PageProps) {
  const { q, category, page } = await searchParams;
  const currentPage = Math.max(1, parseInt(page ?? "1", 10) || 1);
  const offset = (currentPage - 1) * GROUPS_PER_PAGE;

  const supabase = await createClient();

  // Build the groups query with filters
  let query = supabase
    .from("groups")
    .select("*", { count: "exact" })
    .eq("is_public", true)
    .order("member_count", { ascending: false })
    .range(offset, offset + GROUPS_PER_PAGE - 1);

  if (category) {
    query = query.eq("category", category);
  }

  if (q) {
    // Search across name and location using Postgres text search
    query = query.or(`name.ilike.%${q}%,location.ilike.%${q}%`);
  }

  const { data: groups, count } = await query;

  // Fetch next upcoming event for each group
  const groupIds = (groups ?? []).map((g) => g.id);

  const nextEventMap: Record<string, string> = {};

  if (groupIds.length > 0) {
    const { data: nextEvents } = await supabase
      .from("events")
      .select("group_id, starts_at")
      .in("group_id", groupIds)
      .gte("starts_at", new Date().toISOString())
      .order("starts_at", { ascending: true });

    if (nextEvents) {
      // Pick the earliest event per group
      for (const event of nextEvents) {
        if (!nextEventMap[event.group_id]) {
          nextEventMap[event.group_id] = event.starts_at;
        }
      }
    }
  }

  const totalPages = Math.ceil((count ?? 0) / GROUPS_PER_PAGE);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Browse Groups</h1>
          <p className="mt-1 text-sm text-gray-600">
            Find hobby groups near you or start your own.
          </p>
        </div>
        <Link href="/groups/new">
          <Button>Create a Group</Button>
        </Link>
      </div>

      <div className="mt-6">
        <GroupSearch />
      </div>

      {groups && groups.length > 0 ? (
        <>
          <p className="mt-6 text-sm text-gray-500">
            {count} group{count !== 1 ? "s" : ""} found
          </p>

          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                nextEventDate={nextEventMap[group.id] ?? null}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              className="mt-8 flex items-center justify-center gap-2"
              aria-label="Pagination"
            >
              {currentPage > 1 && (
                <PaginationLink
                  page={currentPage - 1}
                  q={q}
                  category={category}
                  label="Previous"
                />
              )}

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => (
                  <PaginationLink
                    key={pageNum}
                    page={pageNum}
                    q={q}
                    category={category}
                    label={String(pageNum)}
                    isActive={pageNum === currentPage}
                  />
                )
              )}

              {currentPage < totalPages && (
                <PaginationLink
                  page={currentPage + 1}
                  q={q}
                  category={category}
                  label="Next"
                />
              )}
            </nav>
          )}
        </>
      ) : (
        <div className="mt-12 text-center">
          <p className="text-lg font-medium text-gray-900">No groups found</p>
          <p className="mt-1 text-sm text-gray-500">
            {q || category
              ? "Try adjusting your search or filters."
              : "Be the first to create a group!"}
          </p>
          {(q || category) && (
            <Link href="/groups" className="mt-4 inline-block">
              <Button variant="outline">Clear filters</Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

interface PaginationLinkProps {
  page: number;
  q?: string;
  category?: string;
  label: string;
  isActive?: boolean;
}

function PaginationLink({
  page,
  q,
  category,
  label,
  isActive = false,
}: PaginationLinkProps) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  if (page > 1) params.set("page", String(page));

  const href = `/groups${params.toString() ? `?${params.toString()}` : ""}`;

  return (
    <Link
      href={href}
      className={
        isActive
          ? "inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-medium text-white"
          : "inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
      }
      aria-current={isActive ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

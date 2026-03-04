import { createClient } from "@/lib/supabase/server";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { formatRelativeDate } from "@/lib/utils";
import { ExternalLink, FolderOpen, Pin, Plus } from "lucide-react";
import AddResourceForm from "./AddResourceForm";

export default async function ResourcesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: circle } = await supabase
    .from("circles")
    .select("id")
    .eq("slug", slug)
    .single();

  if (!circle) return null;

  const { data: { user } } = await supabase.auth.getUser();

  let isMember = false;
  if (user) {
    const { data: member } = await supabase
      .from("members")
      .select("id")
      .eq("circle_id", circle.id)
      .eq("user_id", user.id)
      .single();
    isMember = !!member;
  }

  const { data: resources } = await supabase
    .from("resources")
    .select("*, profiles!resources_added_by_fkey(display_name)")
    .eq("circle_id", circle.id)
    .order("is_pinned", { ascending: false })
    .order("created_at", { ascending: false });

  // Group by category
  const pinned = resources?.filter((r) => r.is_pinned) ?? [];
  const categorized = new Map<string, typeof resources>();
  for (const resource of resources?.filter((r) => !r.is_pinned) ?? []) {
    const cat = resource.category || "Uncategorized";
    const existing = categorized.get(cat) ?? [];
    existing.push(resource);
    categorized.set(cat, existing);
  }

  return (
    <div>
      {isMember && <AddResourceForm circleSlug={slug} />}

      {(!resources || resources.length === 0) ? (
        <Card className="text-center">
          <div className="py-8">
            <FolderOpen className="mx-auto mb-4 h-12 w-12 text-gray-300" />
            <p className="text-gray-500">No resources yet.</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {pinned.length > 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-900">
                <Pin className="h-4 w-4 text-amber-600" />
                Pinned
              </h2>
              <div className="space-y-2">
                {pinned.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
            </div>
          )}

          {Array.from(categorized.entries()).map(([cat, items]) => (
            <div key={cat}>
              <h2 className="mb-3 text-lg font-semibold text-gray-900">{cat}</h2>
              <div className="space-y-2">
                {items?.map((resource) => (
                  <ResourceCard key={resource.id} resource={resource} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface ResourceCardProps {
  resource: {
    id: string;
    title: string;
    description: string | null;
    url: string | null;
    is_pinned: boolean;
    created_at: string;
    profiles: { display_name: string } | null;
  };
}

function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Card padding="sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-gray-900">{resource.title}</h3>
            {resource.is_pinned && <Pin className="h-3 w-3 text-amber-600" />}
          </div>
          {resource.description && (
            <p className="mt-0.5 text-sm text-gray-500">{resource.description}</p>
          )}
          <p className="mt-1 text-xs text-gray-400">
            Added by {resource.profiles?.display_name} &middot; {formatRelativeDate(resource.created_at)}
          </p>
        </div>
        {resource.url && (
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-amber-700"
            aria-label="Open link"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </Card>
  );
}

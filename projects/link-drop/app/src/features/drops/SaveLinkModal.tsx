import { useState, useEffect } from "react";
import { Modal } from "@/components/Modal";
import { Input } from "@/components/Input";
import { Button } from "@/components/Button";
import { TagInput } from "@/components/TagInput";
import { Skeleton } from "@/components/Skeleton";
import { useUiStore } from "@/store/uiStore";
import { useAuth } from "@/hooks/useAuth";
import { useDrops, useSaveLink } from "@/hooks/useDrops";
import { useOgMetadata } from "@/hooks/useOgMetadata";
import { isValidUrl, extractDomain } from "@/lib/utils";
import { DEMO_TAGS } from "@/lib/demo-data";
import { ExternalLink } from "lucide-react";

export function SaveLinkModal() {
  const { saveLinkModalOpen, saveLinkTargetDropId, closeSaveLinkModal } =
    useUiStore();
  const { user } = useAuth();
  const { data: drops } = useDrops(user?.id);
  const saveLink = useSaveLink();
  const { metadata, loading: ogLoading, fetchMetadata, reset } = useOgMetadata();

  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dropId, setDropId] = useState(saveLinkTargetDropId ?? "");
  const [tags, setTags] = useState<string[]>([]);

  // Pre-fill URL from QuickSave
  useEffect(() => {
    if (saveLinkModalOpen) {
      const quickUrl = sessionStorage.getItem("quicksave-url");
      if (quickUrl) {
        setUrl(quickUrl);
        sessionStorage.removeItem("quicksave-url");
        void fetchMetadata(quickUrl);
      }
      if (saveLinkTargetDropId) {
        setDropId(saveLinkTargetDropId);
      }
    } else {
      setUrl("");
      setTitle("");
      setDescription("");
      setDropId("");
      setTags([]);
      reset();
    }
  }, [saveLinkModalOpen, saveLinkTargetDropId, fetchMetadata, reset]);

  // Fill title/description from OG metadata
  useEffect(() => {
    if (metadata) {
      setTitle(metadata.title || "");
      setDescription(metadata.description || "");
    }
  }, [metadata]);

  async function handleFetchOg() {
    const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;
    if (isValidUrl(normalizedUrl)) {
      setUrl(normalizedUrl);
      await fetchMetadata(normalizedUrl);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url || !dropId || !user) return;

    await saveLink.mutateAsync({
      drop_id: dropId,
      user_id: user.id,
      url,
      title: title || url,
      description,
      og_image_url: metadata?.image ?? null,
      favicon_url: metadata?.favicon ?? null,
      domain: extractDomain(url),
      tags,
    });

    closeSaveLinkModal();
  }

  const tagSuggestions = DEMO_TAGS.map((t) => t.name);

  return (
    <Modal open={saveLinkModalOpen} onClose={closeSaveLinkModal} title="Save Link">
      <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
        <div className="flex gap-2">
          <div className="flex-1">
            <Input
              label="URL"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>
          <div className="flex items-end">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => void handleFetchOg()}
              loading={ogLoading}
              disabled={!url}
            >
              Fetch
            </Button>
          </div>
        </div>

        {/* OG Preview */}
        {ogLoading && (
          <div className="rounded-lg border border-border p-3 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-full" />
          </div>
        )}
        {metadata && !ogLoading && (
          <div className="rounded-lg border border-border p-3 flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-surface-alt">
              {metadata.favicon ? (
                <img src={metadata.favicon} alt="" className="size-6 rounded" />
              ) : (
                <ExternalLink className="size-5 text-text-tertiary" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text-primary truncate">
                {metadata.title}
              </p>
              <p className="text-xs text-text-tertiary">{metadata.domain}</p>
            </div>
          </div>
        )}

        <Input
          label="Title"
          placeholder="Link title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-primary">
            Description
          </label>
          <textarea
            placeholder="Optional description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100 resize-none"
          />
        </div>

        {/* Drop selector */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-primary">
            Save to Drop
          </label>
          <select
            value={dropId}
            onChange={(e) => setDropId(e.target.value)}
            required
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
          >
            <option value="">Select a Drop...</option>
            {drops?.map((drop) => (
              <option key={drop.id} value={drop.id}>
                {drop.title}
              </option>
            ))}
          </select>
        </div>

        {/* Tags */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-text-primary">Tags</label>
          <TagInput
            tags={tags}
            onChange={setTags}
            suggestions={tagSuggestions}
            placeholder="Add tags..."
          />
        </div>

        <Button
          type="submit"
          loading={saveLink.isPending}
          disabled={!url || !dropId}
          className="w-full"
        >
          Save Link
        </Button>
      </form>
    </Modal>
  );
}

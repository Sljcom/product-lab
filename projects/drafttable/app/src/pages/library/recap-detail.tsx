import { useState } from "react";
import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Trash2,
  MapPin,
  Users,
  HelpCircle,
  Star,
} from "lucide-react";
import { useRecap, useDeleteRecap } from "@/hooks/use-recaps";
import { useAppStore } from "@/stores/app-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Spinner } from "@/components/ui/spinner";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function RecapDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const showToast = useAppStore((s) => s.showToast);
  const { data: recap, isLoading } = useRecap(id ?? "");
  const deleteRecap = useDeleteRecap();

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!recap) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
        <p className="text-surface-500">Recap not found.</p>
        <Button variant="ghost" onClick={() => navigate("/library")}>
          Back to Library
        </Button>
      </div>
    );
  }

  function handleDelete() {
    if (!recap) return;
    deleteRecap.mutate(
      { recapId: recap.id, campaignId: recap.campaign_id },
      {
        onSuccess: () => {
          showToast("Recap deleted.", "info");
          navigate("/library");
        },
      }
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate("/library")}
          className="flex items-center gap-1.5 text-sm font-medium text-surface-500 transition-colors hover:text-surface-700"
        >
          <ArrowLeft className="size-4" />
          Back to Library
        </button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => setShowDeleteModal(true)}
        >
          <Trash2 className="size-4" />
          Delete
        </Button>
      </div>

      <Card>
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-surface-900">
              Session {recap.session_number ?? "\u2014"}
            </h1>
            <Badge variant="info" size="md">
              Session {recap.session_number ?? "?"}
            </Badge>
          </div>
          <p className="mt-1 text-xs text-surface-400">
            Created {formatDate(recap.created_at)}
          </p>
        </div>

        <Section title="Summary">
          <p className="text-sm leading-relaxed text-surface-700">
            {recap.summary ?? "No summary available."}
          </p>
        </Section>

        <Section title="Key Events" icon={Star}>
          {recap.key_events.length > 0 ? (
            <ol className="flex flex-col gap-2">
              {recap.key_events.map((event, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-surface-700">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{event}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm italic text-surface-400">
              No key events recorded.
            </p>
          )}
        </Section>

        <Section title="New NPCs" icon={Users}>
          {recap.new_npcs.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {recap.new_npcs.map((npc) => (
                <Badge key={npc} variant="purple" size="md">
                  {npc}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm italic text-surface-400">
              No new NPCs introduced.
            </p>
          )}
        </Section>

        <Section title="New Locations" icon={MapPin}>
          {recap.new_locations.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {recap.new_locations.map((loc) => (
                <Badge key={loc} variant="info" size="md">
                  {loc}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm italic text-surface-400">
              No new locations discovered.
            </p>
          )}
        </Section>

        <Section title="Unresolved Threads" icon={HelpCircle}>
          {recap.unresolved_threads.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {recap.unresolved_threads.map((thread, idx) => (
                <li key={idx} className="flex gap-2 text-sm text-surface-700">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-400" />
                  {thread}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm italic text-surface-400">
              All threads resolved!
            </p>
          )}
        </Section>

        <Section title="Original Notes">
          <div className="rounded-lg border border-surface-200 bg-surface-50 p-3">
            <p className="whitespace-pre-wrap text-sm text-surface-600">
              {recap.raw_notes}
            </p>
          </div>
        </Section>
      </Card>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Session Recap"
        size="sm"
      >
        <p className="mb-4 text-sm text-surface-600">
          Are you sure you want to delete the Session{" "}
          {recap.session_number ?? "\u2014"} recap? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDeleteModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            disabled={deleteRecap.isPending}
          >
            <Trash2 className="size-4" />
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}

interface SectionProps {
  title: string;
  icon?: typeof Star;
  children: ReactNode;
}

function Section({ title, icon: Icon, children }: SectionProps) {
  return (
    <div className="mb-5 border-t border-surface-100 pt-5">
      <h2 className="mb-2 flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-surface-500">
        {Icon && <Icon className="size-4" />}
        {title}
      </h2>
      {children}
    </div>
  );
}

export default RecapDetailPage;

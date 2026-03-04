import { useState } from "react";
import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Edit, Trash2, Save, X } from "lucide-react";
import type { EncounterDifficulty, MonsterEntry } from "@/types/generation";
import {
  useEncounter,
  useUpdateEncounter,
  useDeleteEncounter,
} from "@/hooks/use-encounters";
import { useAppStore } from "@/stores/app-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Modal } from "@/components/ui/modal";
import { Spinner } from "@/components/ui/spinner";

function difficultyBadgeVariant(difficulty: EncounterDifficulty) {
  const map: Record<
    EncounterDifficulty,
    "success" | "warning" | "danger" | "info" | "default" | "purple"
  > = {
    trivial: "default",
    easy: "success",
    low: "success",
    medium: "warning",
    moderate: "warning",
    hard: "danger",
    severe: "danger",
    deadly: "purple",
    extreme: "purple",
  };
  return map[difficulty];
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

interface EditableEncounter {
  environment: string;
  narrative_hook: string;
  terrain_details: string;
  tactical_notes: string;
  xp_reward: string;
}

function EncounterDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const showToast = useAppStore((s) => s.showToast);
  const { data: encounter, isLoading } = useEncounter(id ?? "");
  const updateEncounter = useUpdateEncounter();
  const deleteEncounter = useDeleteEncounter();

  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editData, setEditData] = useState<EditableEncounter>({
    environment: "",
    narrative_hook: "",
    terrain_details: "",
    tactical_notes: "",
    xp_reward: "",
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!encounter) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
        <p className="text-surface-500">Encounter not found.</p>
        <Button variant="ghost" onClick={() => navigate("/library")}>
          Back to Library
        </Button>
      </div>
    );
  }

  function handleStartEdit() {
    if (!encounter) return;
    setEditData({
      environment: encounter.environment ?? "",
      narrative_hook: encounter.narrative_hook ?? "",
      terrain_details: encounter.terrain_details ?? "",
      tactical_notes: encounter.tactical_notes ?? "",
      xp_reward: String(encounter.xp_reward ?? ""),
    });
    setIsEditing(true);
  }

  function handleCancelEdit() {
    setIsEditing(false);
  }

  function handleSave() {
    if (!encounter) return;
    updateEncounter.mutate(
      {
        id: encounter.id,
        environment: editData.environment,
        narrative_hook: editData.narrative_hook,
        terrain_details: editData.terrain_details,
        tactical_notes: editData.tactical_notes,
        xp_reward: editData.xp_reward ? Number(editData.xp_reward) : null,
      },
      {
        onSuccess: () => {
          setIsEditing(false);
          showToast("Encounter updated!", "success");
        },
      }
    );
  }

  function handleDelete() {
    if (!encounter) return;
    deleteEncounter.mutate(
      { encounterId: encounter.id, campaignId: encounter.campaign_id },
      {
        onSuccess: () => {
          showToast("Encounter deleted.", "info");
          navigate("/library");
        },
      }
    );
  }

  function updateField<K extends keyof EditableEncounter>(
    key: K,
    value: EditableEncounter[K]
  ) {
    setEditData((prev) => ({ ...prev, [key]: value }));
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
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button variant="ghost" size="sm" onClick={handleCancelEdit}>
                <X className="size-4" />
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                disabled={updateEncounter.isPending}
              >
                <Save className="size-4" />
                Save Changes
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleStartEdit}
              >
                <Edit className="size-4" />
                Edit
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setShowDeleteModal(true)}
              >
                <Trash2 className="size-4" />
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      <Card>
        <div className="mb-6">
          {isEditing ? (
            <Input
              label="Environment"
              value={editData.environment}
              onChange={(e) => updateField("environment", e.target.value)}
            />
          ) : (
            <h1 className="text-2xl font-bold text-surface-900">
              {encounter.environment ?? "Unnamed Encounter"}
            </h1>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge
              variant={difficultyBadgeVariant(encounter.difficulty)}
              size="md"
            >
              {encounter.difficulty}
            </Badge>
            {encounter.xp_reward != null && (
              <span className="text-sm text-surface-500">
                {encounter.xp_reward} XP
              </span>
            )}
            {!isEditing && (
              <span className="text-xs text-surface-400">
                · Created {formatDate(encounter.created_at)}
              </span>
            )}
          </div>
        </div>

        <Section title="Narrative Hook">
          {isEditing ? (
            <Textarea
              value={editData.narrative_hook}
              onChange={(e) => updateField("narrative_hook", e.target.value)}
              rows={3}
            />
          ) : (
            <p className="text-sm leading-relaxed text-surface-700">
              {encounter.narrative_hook ?? "No narrative hook."}
            </p>
          )}
        </Section>

        <Section title="Monsters">
          <div className="flex flex-col gap-3">
            {encounter.monsters.map((monster, idx) => (
              <MonsterCard key={idx} monster={monster} />
            ))}
          </div>
        </Section>

        <Section title="Terrain Details">
          {isEditing ? (
            <Textarea
              value={editData.terrain_details}
              onChange={(e) => updateField("terrain_details", e.target.value)}
              rows={4}
            />
          ) : (
            <p className="text-sm leading-relaxed text-surface-700">
              {encounter.terrain_details ?? "No terrain details."}
            </p>
          )}
        </Section>

        <Section title="Tactical Notes">
          {isEditing ? (
            <Textarea
              value={editData.tactical_notes}
              onChange={(e) => updateField("tactical_notes", e.target.value)}
              rows={4}
            />
          ) : (
            <p className="text-sm leading-relaxed text-surface-700">
              {encounter.tactical_notes ?? "No tactical notes."}
            </p>
          )}
        </Section>

        {isEditing && (
          <Section title="XP Reward">
            <Input
              type="number"
              value={editData.xp_reward}
              onChange={(e) => updateField("xp_reward", e.target.value)}
              className="w-40"
            />
          </Section>
        )}
      </Card>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Encounter"
        size="sm"
      >
        <p className="mb-4 text-sm text-surface-600">
          Are you sure you want to delete this encounter? This action cannot be
          undone.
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
            disabled={deleteEncounter.isPending}
          >
            <Trash2 className="size-4" />
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}

interface MonsterCardProps {
  monster: MonsterEntry;
}

function MonsterCard({ monster }: MonsterCardProps) {
  const statBlock = monster.stat_block as Record<string, unknown>;

  return (
    <div className="rounded-lg border border-surface-200 bg-surface-50 p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-medium text-surface-900">{monster.name}</span>
          <Badge variant="default">x{monster.count}</Badge>
        </div>
        {Object.keys(statBlock).length > 0 && (
          <div className="flex gap-2">
            {Object.entries(statBlock).map(([key, val]) => (
              <span key={key} className="text-xs text-surface-500">
                <span className="font-semibold uppercase">{key}:</span>{" "}
                {String(val)}
              </span>
            ))}
          </div>
        )}
      </div>
      <p className="mt-2 text-sm text-surface-600">
        <span className="font-medium text-surface-700">Tactics:</span>{" "}
        {monster.tactics}
      </p>
    </div>
  );
}

interface SectionProps {
  title: string;
  children: ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <div className="mb-5 border-t border-surface-100 pt-5">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-surface-500">
        {title}
      </h2>
      {children}
    </div>
  );
}

export default EncounterDetailPage;

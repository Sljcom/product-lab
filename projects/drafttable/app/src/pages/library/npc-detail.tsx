import { useState } from "react";
import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  Trash2,
  Save,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { NpcImportance } from "@/types/generation";
import { useNpc, useUpdateNpc, useDeleteNpc } from "@/hooks/use-npcs";
import { useAppStore } from "@/stores/app-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Modal } from "@/components/ui/modal";
import { Spinner } from "@/components/ui/spinner";

function importanceBadgeVariant(importance: NpcImportance) {
  const map = {
    minor: "default",
    supporting: "info",
    major: "purple",
  } as const;
  return map[importance];
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

interface EditableNpc {
  name: string;
  race: string;
  gender: string;
  age: string;
  occupation: string;
  importance: NpcImportance;
  personality_traits: string;
  backstory: string;
  secret: string;
  appearance: string;
  voice_notes: string;
}

function NpcDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const showToast = useAppStore((s) => s.showToast);
  const { data: npc, isLoading } = useNpc(id ?? "");
  const updateNpc = useUpdateNpc();
  const deleteNpc = useDeleteNpc();

  const [isEditing, setIsEditing] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editData, setEditData] = useState<EditableNpc>({
    name: "",
    race: "",
    gender: "",
    age: "",
    occupation: "",
    importance: "minor",
    personality_traits: "",
    backstory: "",
    secret: "",
    appearance: "",
    voice_notes: "",
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!npc) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
        <p className="text-surface-500">NPC not found.</p>
        <Button variant="ghost" onClick={() => navigate("/library")}>
          Back to Library
        </Button>
      </div>
    );
  }

  function handleStartEdit() {
    if (!npc) return;
    setEditData({
      name: npc.name,
      race: npc.race ?? "",
      gender: npc.gender ?? "",
      age: npc.age ?? "",
      occupation: npc.occupation ?? "",
      importance: npc.importance,
      personality_traits: npc.personality_traits.join(", "),
      backstory: npc.backstory ?? "",
      secret: npc.secret ?? "",
      appearance: npc.appearance ?? "",
      voice_notes: npc.voice_notes ?? "",
    });
    setIsEditing(true);
  }

  function handleCancelEdit() {
    setIsEditing(false);
  }

  function handleSave() {
    if (!npc) return;
    updateNpc.mutate(
      {
        id: npc.id,
        name: editData.name,
        race: editData.race,
        gender: editData.gender,
        age: editData.age,
        occupation: editData.occupation,
        importance: editData.importance,
        personality_traits: editData.personality_traits
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        backstory: editData.backstory,
        secret: editData.secret || null,
        appearance: editData.appearance,
        voice_notes: editData.voice_notes,
      },
      {
        onSuccess: () => {
          setIsEditing(false);
          showToast("NPC updated!", "success");
        },
      }
    );
  }

  function handleDelete() {
    if (!npc) return;
    deleteNpc.mutate(
      { npcId: npc.id, campaignId: npc.campaign_id },
      {
        onSuccess: () => {
          showToast("NPC deleted.", "info");
          navigate("/library");
        },
      }
    );
  }

  function updateField<K extends keyof EditableNpc>(
    key: K,
    value: EditableNpc[K]
  ) {
    setEditData((prev) => ({ ...prev, [key]: value }));
  }

  const statBlock = npc.stat_block as Record<string, number> | null;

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
                disabled={updateNpc.isPending}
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
              label="Name"
              value={editData.name}
              onChange={(e) => updateField("name", e.target.value)}
            />
          ) : (
            <h1 className="text-2xl font-bold text-surface-900">{npc.name}</h1>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-2">
            {isEditing ? (
              <div className="flex w-full flex-wrap gap-3">
                <Input
                  label="Race"
                  value={editData.race}
                  onChange={(e) => updateField("race", e.target.value)}
                  className="flex-1"
                />
                <Input
                  label="Gender"
                  value={editData.gender}
                  onChange={(e) => updateField("gender", e.target.value)}
                  className="w-32"
                />
                <Input
                  label="Age"
                  value={editData.age}
                  onChange={(e) => updateField("age", e.target.value)}
                  className="w-24"
                />
                <Input
                  label="Occupation"
                  value={editData.occupation}
                  onChange={(e) => updateField("occupation", e.target.value)}
                  className="flex-1"
                />
              </div>
            ) : (
              <>
                <span className="text-sm text-surface-600">
                  {[npc.race, npc.gender, npc.age ? `Age ${npc.age}` : null]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
                {npc.occupation && (
                  <Badge variant="default">{npc.occupation}</Badge>
                )}
                <Badge variant={importanceBadgeVariant(npc.importance)}>
                  {npc.importance}
                </Badge>
              </>
            )}
          </div>
          {!isEditing && (
            <p className="mt-1 text-xs text-surface-400">
              Created {formatDate(npc.created_at)}
            </p>
          )}
        </div>

        <Section title="Appearance">
          {isEditing ? (
            <Textarea
              value={editData.appearance}
              onChange={(e) => updateField("appearance", e.target.value)}
              rows={3}
            />
          ) : (
            <p className="text-sm leading-relaxed text-surface-700">
              {npc.appearance ?? "No appearance described."}
            </p>
          )}
        </Section>

        <Section title="Personality Traits">
          {isEditing ? (
            <Input
              value={editData.personality_traits}
              onChange={(e) =>
                updateField("personality_traits", e.target.value)
              }
              helperText="Comma-separated traits"
            />
          ) : (
            <div className="flex flex-wrap gap-2">
              {npc.personality_traits.map((trait) => (
                <Badge key={trait} variant="purple" size="md">
                  {trait}
                </Badge>
              ))}
            </div>
          )}
        </Section>

        <Section title="Backstory">
          {isEditing ? (
            <Textarea
              value={editData.backstory}
              onChange={(e) => updateField("backstory", e.target.value)}
              rows={5}
            />
          ) : (
            <p className="text-sm leading-relaxed text-surface-700">
              {npc.backstory ?? "No backstory available."}
            </p>
          )}
        </Section>

        <Section title="Secret">
          {isEditing ? (
            <Textarea
              value={editData.secret}
              onChange={(e) => updateField("secret", e.target.value)}
              rows={3}
            />
          ) : npc.secret ? (
            <div>
              <button
                type="button"
                onClick={() => setShowSecret(!showSecret)}
                className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
              >
                {showSecret ? (
                  <>
                    <ChevronUp className="size-4" />
                    Hide Secret
                  </>
                ) : (
                  <>
                    <ChevronDown className="size-4" />
                    Reveal Secret
                  </>
                )}
              </button>
              {showSecret && (
                <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-relaxed text-amber-900">
                  {npc.secret}
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm italic text-surface-400">
              No secrets recorded.
            </p>
          )}
        </Section>

        <Section title="Voice Notes">
          {isEditing ? (
            <Textarea
              value={editData.voice_notes}
              onChange={(e) => updateField("voice_notes", e.target.value)}
              rows={3}
            />
          ) : (
            <p className="text-sm leading-relaxed text-surface-700">
              {npc.voice_notes ?? "No voice notes."}
            </p>
          )}
        </Section>

        {statBlock && (
          <Section title="Stat Block">
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-8">
              {Object.entries(statBlock).map(([key, val]) => (
                <div
                  key={key}
                  className="flex flex-col items-center rounded-lg border border-surface-200 bg-surface-50 px-2 py-2"
                >
                  <span className="text-xs font-semibold uppercase text-surface-500">
                    {key}
                  </span>
                  <span className="text-lg font-bold text-surface-900">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </Section>
        )}
      </Card>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete NPC"
        size="sm"
      >
        <p className="mb-4 text-sm text-surface-600">
          Are you sure you want to delete{" "}
          <span className="font-semibold">{npc.name}</span>? This action cannot
          be undone.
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
            disabled={deleteNpc.isPending}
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

export default NpcDetailPage;
